import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Curated Selection",
    detail: "Everyday electronics, clothing, home pieces, and outdoor gear.",
  },
  {
    title: "Direct Ordering",
    detail: "Simple bag management, variant selection, and order tracking.",
  },
  {
    title: "Fast Support",
    detail: "Reach our team anytime through the contact page.",
  },
];

export default function AboutPage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">About {storeName}</h1>
        <p className="mt-2 text-stone-600">
          {storeName} is a straightforward online store focused on clean design, reliable
          everyday products, and an effortless shopping experience.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm">
        <Image
          src="/images/about-showcase.webp"
          alt={`${storeName} showroom`}
          width={720}
          height={320}
          className="h-64 w-full object-cover sm:h-72"
          priority
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-stone-200 bg-white p-5"
          >
            <h2 className="text-sm font-semibold text-stone-900">{item.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-stone-100/80 p-6">
        <h2 className="text-base font-semibold text-stone-900">Explore {storeName}</h2>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link href="/products" className="text-sm font-semibold text-teal-700 hover:underline">
            Browse Catalog
          </Link>
          <Link href="/categories" className="text-sm font-semibold text-teal-700 hover:underline">
            View Departments
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-teal-700 hover:underline">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
