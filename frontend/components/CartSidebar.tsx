"use client";
import React from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useUI } from "../context/UIContext";

export default function CartSidebar(): React.ReactElement | null {
  const { items, updateQty, remove, clear } = useCart();
  const { cartOpen, closeCart } = useUI();

  if (!cartOpen) return null;

  const subTotal = items.reduce((s, it) => {
    const priceNum = Number(String(it.price).replace(/[^0-9.-]+/g, "")) || 0;
    return s + priceNum * (it.quantity || 0);
  }, 0);

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="font-semibold">Your Cart ({items.length})</div>
        <button onClick={closeCart} className="text-gray-600">Close</button>
      </div>

      <div className="p-4 flex-1 overflow-auto">
        {items.length === 0 ? (
          <div className="text-gray-500">Cart is empty</div>
        ) : (
          <div className="space-y-4">
            {items.map((it) => (
              <div key={it.product_id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {it.img ? (
                    <img src={(it.img as any).src || it.img} alt={it.title} className="w-14 h-14 object-cover rounded" />
                  ) : (
                    <div className="w-14 h-14 bg-gray-100 rounded" />
                  )}
                  <div>
                    <div className="font-medium">{it.title}</div>
                    <div className="text-sm text-gray-500">{it.price}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(it.product_id, Math.max(1, (it.quantity || 1) - 1))} className="px-2 py-1 bg-gray-200 rounded">-</button>
                  <div className="px-2">{it.quantity}</div>
                  <button onClick={() => updateQty(it.product_id, (it.quantity || 1) + 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                  <button onClick={() => remove(it.product_id)} className="ml-3 text-sm text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-600">Subtotal</div>
          <div className="font-semibold">${subTotal.toFixed(2)}</div>
        </div>

        <div className="flex gap-2">
          <Link href="/checkout">
            <button onClick={closeCart} className="flex-1 px-4 py-2 bg-red-500 text-white rounded">Checkout</button>
          </Link>
          <button onClick={() => clear()} className="px-4 py-2 border rounded">Clear</button>
        </div>
      </div>
    </div>
  );
}
