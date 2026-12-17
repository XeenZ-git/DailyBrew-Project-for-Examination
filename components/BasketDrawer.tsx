"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice } from "@/lib/menu";
import { useBasket } from "./BasketProvider";

export default function BasketDrawer() {
  const { lines, total, count, isOpen, closeBasket, changeQuantity, clear } = useBasket();
  const ref = useRef<HTMLDialogElement>(null);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function handleOrder() {
    clear();
    setOrdered(true);
  }

  return (
    <dialog
      ref={ref}
      onClose={() => {
        closeBasket();
        setOrdered(false);
      }}
      onClick={(e) => {
        if (e.target === ref.current) closeBasket();
      }}
      aria-labelledby="basket-title"
      className="m-0 ml-auto h-full max-h-none w-[min(100vw,26rem)] bg-cream p-0 text-espresso shadow-2xl backdrop:bg-espresso/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-espresso/10 p-4">
          <h2 id="basket-title" className="font-display text-2xl font-bold">
            Your basket
          </h2>
          <button
            type="button"
            onClick={closeBasket}
            aria-label="Close basket"
            className="grid h-9 w-9 place-items-center rounded-full border border-espresso/20 hover:bg-latte focus-visible:outline-2 focus-visible:outline-terracotta"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {ordered && (
            <p role="status" className="rounded-xl bg-sage/20 p-4 text-sm font-medium">
              Thank you! This is a demonstration basket, so no real order was sent.
            </p>
          )}
          {!ordered && lines.length === 0 && (
            <p className="rounded-xl border-2 border-dashed border-espresso/30 p-6 text-center text-roast">
              Your basket is empty. Add a drink or a pastry from the menu.
            </p>
          )}
          <ul className="flex flex-col gap-3">
            {lines.map(({ item, quantity }) => (
              <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="text-sm text-roast">{formatPrice(item.price * quantity)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => changeQuantity(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full border border-espresso/30 font-bold hover:bg-latte focus-visible:outline-2 focus-visible:outline-terracotta"
                  >
                    −
                  </button>
                  <span className="w-5 text-center font-semibold" aria-label={`Quantity ${quantity}`}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeQuantity(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full border border-espresso/30 font-bold hover:bg-latte focus-visible:outline-2 focus-visible:outline-terracotta"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-espresso/10 p-4">
          <div className="mb-3 flex items-center justify-between text-lg">
            <span>
              Total ({count} {count === 1 ? "item" : "items"})
            </span>
            <strong className="text-terracotta">{formatPrice(total)}</strong>
          </div>
          <button
            type="button"
            disabled={lines.length === 0}
            onClick={handleOrder}
            className="w-full rounded-full bg-terracotta px-5 py-3 font-semibold text-white hover:bg-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso disabled:cursor-not-allowed disabled:opacity-50"
          >
            Place demo order
          </button>
        </div>
      </div>
    </dialog>
  );
}
