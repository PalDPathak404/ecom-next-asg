import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/unauthorized");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-lg font-bold text-stone-900">Admin Management</h2>
          <p className="text-xs text-stone-500">
            Authenticated as ADMIN ({session.user.email})
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <Link href="/admin" className="text-stone-700 hover:text-teal-600">
            Products
          </Link>
          <Link href="/admin/products/new" className="text-stone-700 hover:text-teal-600">
            Add Product
          </Link>
          <Link href="/admin/orders" className="text-stone-700 hover:text-teal-600">
            Manage Orders
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
