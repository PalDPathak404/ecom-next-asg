import Image from "next/image";
import Link from "next/link";

const departments = [
  {
    name: "Electronics",
    href: "/categories/electronics",
    description: "Smartphones, ultrabooks, audio gear, and cameras.",
    image: "/images/categories/electronics.jpg",
  },
  {
    name: "Clothing",
    href: "/products?category=clothing",
    description: "Tees, windbreakers, running shoes, and denim.",
    image: "/images/categories/clothing.jpg",
  },
  {
    name: "Home & Living",
    href: "/products?category=home",
    description: "Desk lamps, coffee makers, furniture, and decor.",
    image: "/images/categories/home.jpg",
  },
  {
    name: "Sports & Outdoor",
    href: "/products?category=sports",
    description: "Fitness sets, hiking backpacks, and yoga essentials.",
    image: "/images/categories/sports.webp",
  },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Departments</h1>
      <p className="mt-2 text-stone-600">
        Browse our four core departments to find what you need.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {departments.map((cat) => (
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
            <div className="p-5">
              <h2 className="text-xl font-semibold text-stone-900 group-hover:text-teal-700">
                {cat.name}
              </h2>
              <p className="mt-1.5 text-sm text-stone-600">{cat.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
