import Image from "next/image";
import Link from "next/link";
import PlaceholderPhoto from "@/components/PlaceholderPhoto";
import { formatPrice, splitName } from "@/lib/products";
import type { CatalogItem } from "@/lib/catalog";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogItem;
  priority?: boolean;
}) {
  const { style, colour } = splitName(product.name);
  const sizeRange =
    product.sizes && product.sizes.length > 1
      ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : undefined;

  return (
    <Link href={product.storeUrl ?? `/shop/${product.slug}`} className="group flex flex-col text-[var(--espresso)]">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-[var(--cream-2)]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 30vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <PlaceholderPhoto variant={product.variant ?? "espresso"} height={480} label="Photo coming" />
        )}
      </div>

      {/* Name, colour, price — stacked, so nothing collides in a narrow column. */}
      <div className="pt-4">
        <h3 className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight leading-snug text-[var(--espresso)] font-[family-name:var(--font-body)] group-hover:text-[var(--barnred)]">
          {style}
        </h3>
        {(colour || sizeRange) && (
          <div className="mt-1 text-[13px] text-[var(--espresso-2)]">
            {[colour, sizeRange].filter(Boolean).join(" · ")}
          </div>
        )}
        <div className="mt-1.5 text-[14.5px] text-[var(--espresso)]">
          {typeof product.priceCents === "number" ? formatPrice(product.priceCents) : "Coming soon"}
        </div>
      </div>
    </Link>
  );
}
