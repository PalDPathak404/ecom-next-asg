import { redirect } from "next/navigation";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { fetchProductsFromApi } from "@/lib/api/express";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
    category?: string;
    subcategory?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const sort = params.sort ?? "";
  const category = params.category ?? "";
  const subcategory = params.subcategory ?? "";

  const parsedPage = params.page ? Number.parseInt(params.page, 10) : 1;
  if (params.page && (Number.isNaN(parsedPage) || parsedPage < 1)) {
    redirect("/products?page=1");
  }

  const page = parsedPage;
  const data = await fetchProductsFromApi({
    search,
    sort,
    category,
    subcategory,
    page,
    limit: 12,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Catalog</h1>
        <p className="mt-1 text-sm text-stone-600">
          Search, filter by department, and sort our full product collection.
        </p>
      </div>

      <ProductCatalogClient
        initialProducts={data.products}
        initialPagination={data.pagination}
        initialFilters={{ search, category, subcategory, sort, page }}
      />
    </div>
  );
}
