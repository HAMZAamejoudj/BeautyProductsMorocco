import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { EditorialPageData } from "@/data/pages/types";

export function EditorialPageView({
  data,
  image,
  imageAlt,
  ctaLabel,
  secondaryCtaLabel,
}: {
  data: EditorialPageData;
  image?: string;
  imageAlt?: string;
  ctaLabel: string;
  secondaryCtaLabel: string;
}) {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className={image ? "lg:col-span-7" : "lg:col-span-10"}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AE7862]">
            {data.eyebrow}
          </p>
          <h1 className="heading-page mt-3 text-[#292B28]">{data.h1}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#696B64] sm:text-lg">
            {data.intro}
          </p>
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DED8CE] bg-white">
              <Image
                src={image}
                alt={imageAlt || data.h1}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 space-y-8">
        {data.blocks.map((block) => (
          <section
            key={block.id}
            id={block.id}
            className="rounded-3xl border border-[#DED8CE] bg-white p-7 sm:p-9"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#292B28] sm:text-3xl">
              {block.heading}
            </h2>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-[#696B64]">
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {block.bullets && block.bullets.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-[#DED8CE]/70 pt-4 text-sm text-[#292B28]">
                {block.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#394B40] p-8 text-white">
        <div>
          <h3 className="font-serif text-2xl font-semibold">{ctaLabel}</h3>
          <p className="mt-1 text-sm text-[#DED8CE]">
            Beauty Products Morocco • Marrakesh and Agadir
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/request-quote"
            className="inline-flex items-center gap-2 rounded-full bg-[#C09E68] px-6 py-3 text-sm font-semibold text-[#292B28] hover:bg-[#d2b17c]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:border-white"
          >
            {secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
