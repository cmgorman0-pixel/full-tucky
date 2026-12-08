import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getCatalog, findItem } from "@/lib/catalog";
import {
  shippingCentsFor,
  SHIP_TO_COUNTRIES,
  AUTOMATIC_TAX_ENABLED,
} from "@/lib/commerce";
import { SITE_URL } from "@/lib/site";

const MAX_LINES = 20;
const MAX_QTY_PER_LINE = 10;

type RequestLine = { slug?: unknown; size?: unknown; quantity?: unknown };

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;

  // Degrade honestly: no key means checkout genuinely isn't connected yet.
  if (!secret) {
    return NextResponse.json(
      {
        error: "not_configured",
        message: "Checkout isn't connected yet.",
      },
      { status: 503 }
    );
  }

  let body: { items?: unknown; slug?: unknown; size?: unknown; quantity?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // A cart sends `items`; the older single Buy Now button sent one slug.
  const requested: RequestLine[] = Array.isArray(body?.items)
    ? (body.items as RequestLine[])
    : [{ slug: body?.slug, size: body?.size, quantity: body?.quantity }];

  if (requested.length === 0 || requested.length > MAX_LINES) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const origin = request.headers.get("origin") ?? SITE_URL;

  // The catalog is the only source of names and prices. Nothing the browser
  // sends is charged: each line is looked up again here, and only its product,
  // size and quantity are taken from the request.
  const { items: catalog } = await getCatalog();

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  const summary: string[] = [];

  for (const line of requested) {
    const slug = typeof line?.slug === "string" ? line.slug : "";
    const size = typeof line?.size === "string" ? line.size : "";
    const rawQty = typeof line?.quantity === "number" ? line.quantity : 1;
    const quantity = Math.min(Math.max(Math.trunc(rawQty) || 1, 1), MAX_QTY_PER_LINE);

    const product = slug ? findItem(catalog, slug) : undefined;
    if (!product) {
      return NextResponse.json({ error: "unknown_product", slug }, { status: 404 });
    }

    if (typeof product.priceCents !== "number") {
      return NextResponse.json(
        { error: "no_price", slug, message: "This item isn't priced yet." },
        { status: 409 }
      );
    }

    if (product.sizes && !product.sizes.includes(size)) {
      return NextResponse.json({ error: "size_required", slug }, { status: 400 });
    }

    // The size goes in the line's name so it shows on the checkout page, the
    // customer's receipt and the order in the Stripe dashboard.
    const name = product.sizes ? `${product.name} (Size ${size})` : product.name;
    const image = product.image
      ? product.image.startsWith("/")
        ? `${origin}${product.image}`
        : product.image
      : undefined;

    lineItems.push({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: product.priceCents,
        product_data: {
          name,
          images: image ? [image] : undefined,
          metadata: {
            ...(product.id ? { product_id: product.id } : {}),
            slug: product.slug,
            ...(product.sizes ? { size } : {}),
          },
        },
      },
    });
    summary.push(`${quantity} x ${name}`);
  }

  // Shipping is worked out here, from the prices the server just looked up,
  // never from anything the browser sent.
  const subtotalCents = lineItems.reduce(
    (sum, l) => sum + (l.price_data?.unit_amount ?? 0) * (l.quantity ?? 1),
    0
  );
  const shippingCents = shippingCentsFor(subtotalCents);

  // What to pack, readable on the payment in the Stripe dashboard.
  const order = summary.join("; ").slice(0, 500);

  try {
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      metadata: { order },
      payment_intent_data: { metadata: { order } },
      shipping_address_collection: {
        allowed_countries: [...SHIP_TO_COUNTRIES],
      },
      ...(typeof shippingCents === "number"
        ? {
            shipping_options: [
              {
                shipping_rate_data: {
                  type: "fixed_amount" as const,
                  display_name:
                    shippingCents === 0 ? "Free shipping" : "Standard shipping",
                  fixed_amount: {
                    amount: shippingCents,
                    currency: "usd",
                  },
                },
              },
            ],
          }
        : {}),
      automatic_tax: { enabled: AUTOMATIC_TAX_ENABLED },
      success_url: `${origin}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout session failed:", err);
    return NextResponse.json({ error: "stripe_error" }, { status: 502 });
  }
}
