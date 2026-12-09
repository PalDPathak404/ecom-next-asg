import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export const revalidate = 60;

const departmentCards = [
  {
    name: "Electronics",
    href: "/categories/electronics",
    image: "/images/categories/electronics.jpg",
    tagline: "Phones, laptops, audio & cameras",
  },
  {
    name: "Clothing",
    href: "/products?category=clothing",
    image: "/images/categories/clothing.jpg",
    tagline: "Everyday tees, jackets, denim & footwear",
  },
  {
    name: "Home & Living",
    href: "/products?category=home",
    image: "/images/categories/home.jpg",
    tagline: "Lighting, kitchenware, seating & decor",
  },
  {
    name: "Sports & Outdoor",
    href: "/products?category=sports",
    image: "/images/categories/sports.webp",
    tagline: "Packs, training gear, cycling & yoga",
  },
];

const storePillars = [
  {
    title: "Curated Everyday Goods",
    description: "Four core departments stocked with practical, reliable essentials.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear variant options, live stock counts, and straightforward checkout.",
  },
  {
    title: "Order History & Support",
    description: "Track your purchases anytime from your customer dashboard.",
  },
];

export default async function HomePage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";
  const { products: featured } = await fetchProductsFromApi({ limit: 4, page: 1 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-3xl bg-teal-950 text-stone-50 shadow-sm">
        <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-12 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="inline-block rounded-full bg-teal-800/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200">
              {storeName} Essentials
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Simple goods for modern daily life.
            </h1>
            <p className="max-w-lg text-base text-stone-300 sm:text-lg">
              Explore thoughtfully chosen electronics, apparel, home pieces, and outdoor gear—all
              in one clean storefront.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/products"
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-teal-950 transition hover:bg-stone-100"
              >
                Shop Catalog
              </Link>
              <Link
                href="/categories"
                className="rounded-full border border-teal-700 px-6 py-2.5 text-sm font-semibold text-stone-100 transition hover:bg-teal-900"
              >
                Browse Departments
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-teal-800/60 bg-teal-900">
            <Image
              src="/images/hero-banner.webp"
              alt={`${storeName} featured collection`}
              width={560}
              height={380}
              className="h-72 w-full object-cover sm:h-80"
              priority
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Featured Arrivals</h2>
            <p className="mt-1 text-sm text-stone-600">
              Popular picks across our four departments.
            </p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-teal-700 hover:underline">
            View all &rarr;
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-teal-600/50 hover:shadow-md"
            >
              <Link href={`/products/${product.id}`} className="block">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                  <Image
                    src={product.images[0] || "/images/product-placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wide text-teal-700">
                      {product.category}
                    </span>
                    <span className="font-medium text-amber-700">
                      &#9733; {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-stone-900 group-hover:text-teal-700">
                    {product.name}
                  </h3>
                  <p className="text-sm text-stone-500">{product.brand}</p>
                </div>
              </Link>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                <p className="text-base font-bold text-stone-900">
                  ${product.price.toFixed(2)}
                </p>
                <QuickAddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Department */}
      <section className="mt-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Shop by Department</h2>
            <p className="mt-1 text-sm text-stone-600">
              Jump directly to the category you need.
            </p>
          </div>
          <Link href="/categories" className="text-sm font-semibold text-teal-700 hover:underline">
            All departments &rarr;
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {departmentCards.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:border-teal-600/50 hover:shadow-md"
            >
              <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={480}
                  height={260}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-stone-900 group-hover:text-teal-700">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-stone-500">{cat.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Store Pillars */}
      <section className="mt-14 grid grid-cols-1 gap-5 rounded-3xl border border-stone-200 bg-stone-100/80 p-6 sm:grid-cols-3">
        {storePillars.map((item) => (
          <div key={item.title} className="rounded-2xl bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-stone-900">{item.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{item.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
