import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { ProductRecord } from "@/data/products/types";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: ProductRecord;
  locale: AppLocale;
  categoryName: string;
  labels: {
    viewDetails: string;
    addToQuote?: string;
    addedToQuote?: string;
    photoPending: string;
  };
}

export function ProductCard({
  product,
  locale,
  categoryName,
  labels,
}: ProductCardProps) {
  const content = product.locales[locale];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] transition-all duration-300 hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-[#F5F7EC]"
      >
        <ProductImage
          src={product.images[0]}
          alt={content.imageAlt}
          botanicalName={product.botanicalOrMaterialName}
          hasAuthenticPhoto={product.hasAuthenticPhoto}
          pendingLabel={labels.photoPending}
          className="h-full w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A745E]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#118D14]" />
          <span className="truncate">{categoryName}</span>
        </div>

        <h3 className="mb-3 font-serif text-xl font-bold text-[#153B24] transition-colors group-hover:text-[#2E6A41] sm:text-2xl">
          <Link href={`/products/${product.slug}`}>{content.name}</Link>
        </h3>

        <p className="mb-6 flex-1 text-[15px] leading-relaxed text-[#425B47]">
          {content.shortDescription}
        </p>

        <div className="mt-auto border-t border-[#E6ECE0] pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="group/btn inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#E6B84C] to-[#D4A032] px-4 py-2.5 text-xs font-semibold text-[#153B24] shadow-sm transition-all hover:brightness-105 sm:text-sm"
          >
            <span>{labels.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-0.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </article>
  );
}
