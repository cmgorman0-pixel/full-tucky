import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({
  product,
  wide = false,
}: {
  product: Product;
  /** Fill both columns of the phone grid. */
  wide?: boolean;
}) {
  const sizes = product.sizes ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}` : undefined;

  return (
    <Link href={product.storeUrl} className={`group flex flex-col text-[var(--espresso)] ${wide ? "col-span-2 sm:col-span-1" : ""}`}>
      <div className="relative w-full aspect-square overflow-hidden bg-[var(--cream-2)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={wide ? "(max-width: 639px) 100vw, 30vw" : "(max-width: 639px) 50vw, 30vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Only where there is a real mouse: hidden (and never loaded) on touch. */}
        {product.hover && (
          <Image
            src={product.hover.src}
            alt=""
            fill
            sizes="30vw"
            className="hidden [@media(hover:hover)]:block object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{ objectPosition: product.hover.focus }}
          />
        )}
      </div>

      {/* Name, line, sizes, price: stacked, so nothing collides in a narrow column. */}
      <div className="pt-4">
        <h3 className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight leading-snug text-[var(--espresso)] font-[family-name:var(--font-body)] group-hover:text-[var(--barnred)]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-snug text-[var(--espresso-2)]">{product.blurb}</p>
        {sizes && <div className="mt-1 text-[13px] text-[var(--espresso-2)]">{sizes}</div>}
        <div className="mt-1.5 text-[14.5px] text-[var(--espresso)]">{formatPrice(product.priceCents)}</div>
      </div>
    </Link>
  );
}
