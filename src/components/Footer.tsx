import Link from "next/link";

export function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-800 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-bold tracking-tight text-white">{storeName}</p>
          <p className="mt-2 text-sm text-stone-400">
            Thoughtfully selected electronics, apparel, home goods, and outdoor essentials.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold text-white">Shop</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/products" className="hover:text-teal-400">
              All Products
            </Link>
            <Link href="/categories" className="hover:text-teal-400">
              Departments
            </Link>
            <Link href="/cart" className="hover:text-teal-400">
              Shopping Bag
            </Link>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold text-white">Company</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/about" className="hover:text-teal-400">
              About {storeName}
            </Link>
            <Link href="/contact" className="hover:text-teal-400">
              Contact Us
            </Link>
            <Link href="/terms" className="hover:text-teal-400">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800 px-4 py-4 text-center text-xs text-stone-500">
        &copy; {year} {storeName}. All rights reserved.
      </div>
    </footer>
  );
}
