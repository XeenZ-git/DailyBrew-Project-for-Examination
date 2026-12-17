import { testimonials } from "@/lib/menu";

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-latte py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 id="reviews-title" className="font-display text-3xl font-bold text-espresso md:text-4xl">
          What our guests say
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <blockquote className="text-roast">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <strong className="block text-espresso">{t.name}</strong>
                <span className="text-roast">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
