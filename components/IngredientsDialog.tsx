"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { formatPrice, type MenuItem } from "@/lib/menu";

interface IngredientsDialogProps {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
}

export default function IngredientsDialog({ item, onClose, onAdd }: IngredientsDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="ingredients-title"
      className="m-auto w-[min(92vw,30rem)] rounded-3xl bg-cream p-0 text-espresso shadow-2xl backdrop:bg-espresso/60"
    >
      {item && (
        <div>
          <Image src={item.image} alt={item.alt} width={800} height={600} className="h-48 w-full object-cover" />
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 id="ingredients-title" className="font-display text-2xl font-bold">
                {item.name}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ingredients window"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-espresso/20 hover:bg-latte focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <p className="mt-2 text-sm text-roast">{item.description}</p>
            <h4 className="mt-4 text-sm font-bold uppercase tracking-wide text-terracotta">Ingredients</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {item.ingredients.map((ing) => (
                <li key={ing} className="rounded-full bg-latte px-3 py-1 text-sm">
                  {ing}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-roast">About {item.calories} kcal per serving.</p>
            <button
              type="button"
              onClick={() => {
                onAdd(item);
                onClose();
              }}
              className="mt-5 w-full rounded-full bg-terracotta px-5 py-3 font-semibold text-white hover:bg-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            >
              Add to basket · {formatPrice(item.price)}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
