"use client";

import type { ProductVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variant: ProductVariant) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  if (!variants.length) return null;

  return (
    <div>
      <p className="text-sm font-medium text-stone-700">Select Variant</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant)}
              aria-pressed={isSelected}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                isSelected
                  ? "border-teal-600 bg-teal-50 text-teal-700 ring-1 ring-teal-600"
                  : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
              }`}
            >
              <div>{variant.name}</div>
              <div className="mt-0.5 text-[11px] text-stone-500">
                ${variant.price.toFixed(2)} &middot; {variant.stock} left
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
