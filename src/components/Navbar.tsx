"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useCart } from "@/hooks/useCart";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalog" },
  { href: "/categories", label: "Departments" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const { totalItems } = useCart();
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#faf8f5]/95 backdrop-blur">
      <div className="bg-stone-900 px-4 py-1.5 text-center text-xs font-medium tracking-wide text-stone-200">
        Free standard shipping on orders over \$75 &middot; 30-day returns
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.svg"
            alt={`${storeName} logo`}
            width={140}
            height={38}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal-700 text-white"
                    : "text-stone-700 hover:bg-stone-200/70 hover:text-stone-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/cart"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isActive("/cart")
                ? "bg-teal-700 text-white"
                : "text-stone-700 hover:bg-stone-200/70 hover:text-stone-900"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Bag</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs font-bold leading-none ${
                isActive("/cart")
                  ? "bg-white text-teal-700"
                  : "bg-teal-700 text-white"
              }`}
            >
              {totalItems}
            </span>
          </Link>

          {status === "authenticated" && session?.user ? (
            <>
              <Link
                href="/dashboard"
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive("/dashboard")
                    ? "bg-teal-700 text-white"
                    : "text-stone-700 hover:bg-stone-200/70"
                }`}
              >
                Orders
              </Link>
              {session.user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive("/admin")
                      ? "bg-amber-700 text-white"
                      : "text-amber-800 hover:bg-amber-100"
                  }`}
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="ml-1 rounded-full border border-stone-300 px-3.5 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-200/70"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`ml-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isActive("/login")
                  ? "bg-teal-700 text-white"
                  : "border border-stone-300 text-stone-800 hover:bg-stone-200/70"
              }`}
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
