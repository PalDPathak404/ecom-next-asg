import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export default async function ElectronicsCategoryPage() {
  const { products } = await fetchProductsFromApi({
    category: "electronics",
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-2 text-sm text-stone-500">
        <Link href="/categories" className="hover:text-teal-700">
          Departments
        </Link>
        <span>/</span>
        <span className="font-medium text-stone-900">Electronics</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Electronics</h1>
            <p className="mt-2 text-stone-600">
              Browse phones, laptops, cameras, and everyday audio gear.
            </p>
            <Link
              href="/products?category=electronics"
              className="mt-4 inline-block rounded-full bg-teal-700 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              View All Electronics &rarr;
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl bg-stone-100">
            <Image
              src="/images/categories/electronics.jpg"
              alt="Electronics department"
              width={480}
              height={260}
              className="h-56 w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-teal-600/50 hover:shadow-sm"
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
              <h2 className="mt-3 font-semibold text-stone-900 group-hover:text-teal-700">
                {product.name}
              </h2>
              <p className="mt-1 text-xs text-stone-500">{product.brand}</p>
            </Link>
            <div className="mt-3 flex items-center justify-between gap-2 pt-2">
              <p className="text-sm font-bold text-stone-800">${product.price.toFixed(2)}</p>
              <QuickAddToCartButton product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
