import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="bg-latte" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:px-6 md:py-16 lg:gap-14">
        <div>
          <p className="mb-3 inline-block rounded-full bg-espresso px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cream">
            Petropavlovsk · Open daily
          </p>
          <h1 id="hero-title" className="font-display text-4xl font-bold leading-tight text-espresso sm:text-5xl lg:text-6xl">
            Fresh coffee for <span className="text-terracotta">every</span> morning.
          </h1>
          <p className="mt-4 max-w-prose text-lg text-roast">
            Daily Brew is a small coffee shop with freshly roasted beans, homemade pastries and a quiet place
            to work, study or meet a friend.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            >
              View the menu
            </a>
            <a
              href="#reservation"
              className="rounded-full border-2 border-espresso px-6 py-3 font-semibold text-espresso transition hover:bg-espresso hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              Reserve a table
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <Image
            src="/images/hero.svg"
            alt="Cup of latte with leaf art surrounded by coffee beans"
            width={1200}
            height={900}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
