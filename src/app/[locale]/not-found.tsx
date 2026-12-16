import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7862]">
        404
      </p>
      <h1 className="heading-page mt-3 text-[#292B28]">Page Not Found</h1>
      <p className="mt-4 max-w-lg text-base text-[#696B64]">
        The requested product, guide, or page could not be found. Explore our
        16-product Moroccan beauty catalog or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#394B40] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C4F3B]"
        >
          Return Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-[#DED8CE] bg-white px-6 py-3 text-sm font-semibold text-[#292B28] transition-colors hover:border-[#394B40]"
        >
          Browse 16 Products
        </Link>
      </div>
    </section>
  );
}
