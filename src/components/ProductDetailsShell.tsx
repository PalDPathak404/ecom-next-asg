"use client";

import { useState } from "react";

export function ProductDetailsShell({ children }: { children: React.ReactNode }) {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        highlighted ? "border-teal-400 bg-teal-50/40" : "border-stone-200 bg-stone-50"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          Server-Rendered Product Specs
        </span>
        <button
          type="button"
          onClick={() => setHighlighted((prev) => !prev)}
          className="text-xs font-medium text-teal-600 hover:underline"
        >
          {highlighted ? "Reset Highlight" : "Highlight Specs"}
        </button>
      </div>
      {children}
    </div>
  );
}
