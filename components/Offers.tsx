import { offers } from "@/lib/menu";

export default function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <h2 id="offers-title" className="font-display text-3xl font-bold text-espresso md:text-4xl">
        Special offers
      </h2>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {offers.map((o) => (
          <li key={o.id} className="offer rounded-2xl bg-espresso p-6 text-cream">
            <p className="inline-block rounded-full bg-caramel px-3 py-1 text-xs font-bold uppercase tracking-wide text-espresso">
              {o.tag}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold">{o.title}</h3>
            <p className="mt-2 text-cream/90">{o.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
