export default function TermsPage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Terms &amp; Conditions</h1>
      <p className="text-stone-600">
        Welcome to {storeName}. By browsing or placing orders on this storefront, you
        agree to the terms below.
      </p>
      <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-stone-900">1. Orders &amp; Pricing</h2>
        <p className="text-sm text-stone-600">
          All prices and stock counts displayed on {storeName} are subject to availability
          at the time an order is submitted.
        </p>
      </section>
      <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-stone-900">2. Privacy &amp; Accounts</h2>
        <p className="text-sm text-stone-600">
          Account credentials are stored securely with hashed passwords and role-based
          access control.
        </p>
      </section>
    </div>
  );
}
