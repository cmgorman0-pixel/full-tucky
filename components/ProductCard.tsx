import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const sizes = product.sizes ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}` : undefined;

  return (
    <Link href={product.storeUrl} className="group flex flex-col text-[var(--espresso)]">
      <div className="relative w-full aspect-square overflow-hidden bg-[var(--cream-2)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 30vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Name, sizes, price: stacked, so nothing collides in a narrow column. */}
      <div className="pt-4">
        <h3 className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight leading-snug text-[var(--espresso)] font-[family-name:var(--font-body)] group-hover:text-[var(--barnred)]">
          {product.name}
        </h3>
        {sizes && <div className="mt-1 text-[13px] text-[var(--espresso-2)]">{sizes}</div>}
        <div className="mt-1.5 text-[14.5px] text-[var(--espresso)]">{formatPrice(product.priceCents)}</div>
      </div>
    </Link>
  );
}
