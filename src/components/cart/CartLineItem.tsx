"use client";

import Image from "next/image";
import { formatVnd } from "@/lib/money";
import type { CartItem } from "./types";

interface CartLineItemProps {
  item: CartItem;
  onUpdateQuantity?: (itemId: string, quantity: number) => void | Promise<void>;
  onRemoveItem?: (itemId: string) => void | Promise<void>;
}

export function CartLineItem({
  item,
  onUpdateQuantity,
  onRemoveItem,
}: CartLineItemProps) {
  const lineTotalVnd = item.unitPriceVnd * item.quantity;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity?.(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    onUpdateQuantity?.(item.id, item.quantity + 1);
  };

  return (
    <li
      className="flex items-center gap-4 border-b border-gray-200 py-4"
      data-testid="cart-line-item"
    >
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">
          {item.name}
        </p>
        <p className="mt-1 text-sm text-gray-500">
          {formatVnd(item.unitPriceVnd)}
        </p>
      </div>

      <div
        className="flex items-center gap-2"
        role="group"
        aria-label={`Số lượng của ${item.name}`}
      >
        <button
          type="button"
          onClick={handleDecrease}
          disabled={item.quantity <= 1}
          aria-label="Giảm số lượng"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <span
          className="w-8 text-center text-sm font-medium tabular-nums"
          aria-live="polite"
          data-testid="line-quantity"
        >
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={handleIncrease}
          aria-label="Tăng số lượng"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          +
        </button>
      </div>

      <div className="w-28 text-right">
        <p
          className="text-sm font-semibold text-gray-900 tabular-nums"
          data-testid="line-total"
        >
          {formatVnd(lineTotalVnd)}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onRemoveItem?.(item.id)}
        aria-label={`Xóa ${item.name} khỏi giỏ hàng`}
        className="rounded-md p-2 text-gray-400 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        ✕
      </button>
    </li>
  );
}
