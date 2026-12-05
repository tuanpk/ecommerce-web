"use client";

import { calcSubtotalVnd, formatVnd } from "@/lib/money";
import { CartLineItem } from "./CartLineItem";
import type { CartPageProps } from "./types";

export function CartPage({
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartPageProps) {
  const subtotalVnd = calcSubtotalVnd(items);
  const isEmpty = items.length === 0;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">Giỏ hàng</h1>

      {isEmpty ? (
        <p
          className="mt-8 rounded-md bg-gray-50 py-12 text-center text-gray-500"
          data-testid="cart-empty"
        >
          Giỏ hàng của bạn đang trống.
        </p>
      ) : (
        <>
          <ul className="mt-6" data-testid="cart-items">
            {items.map((item) => (
              <CartLineItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="text-base font-medium text-gray-700">
              Tạm tính
            </span>
            <span
              className="text-lg font-bold text-gray-900 tabular-nums"
              data-testid="cart-subtotal"
            >
              {formatVnd(subtotalVnd)}
            </span>
          </div>
        </>
      )}
    </main>
  );
}
