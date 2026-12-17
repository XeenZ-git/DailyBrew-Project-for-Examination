import Image from "next/image";
import { formatPrice, type MenuItem } from "@/lib/menu";

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  onShowIngredients: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAdd, onShowIngredients }: MenuCardProps) {
  return (
    <article className="menu-card flex flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-latte">
        <Image
          src={item.image}
          alt={item.alt}
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
        {item.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
            {item.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-espresso">{item.name}</h3>
          <p className="whitespace-nowrap text-lg font-bold text-terracotta">{formatPrice(item.price)}</p>
        </div>
        <p className="flex-1 text-sm text-roast">{item.description}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onAdd(item)}
            className="flex-1 whitespace-nowrap rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white transition hover:bg-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            aria-label={`Add ${item.name} to basket`}
          >
            Add to basket
          </button>
          <button
            type="button"
            onClick={() => onShowIngredients(item)}
            className="rounded-full border border-espresso/30 px-4 py-2 text-sm font-semibold text-espresso transition hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            aria-label={`Show ingredients of ${item.name}`}
          >
            Ingredients
          </button>
        </div>
      </div>
    </article>
  );
}
