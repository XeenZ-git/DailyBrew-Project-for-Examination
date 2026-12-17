import Image from "next/image";

const facts = [
  { value: "2019", label: "Opened" },
  { value: "16 h", label: "Cold brew time" },
  { value: "100%", label: "Fresh beans" },
];

export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden rounded-3xl md:order-2">
          <Image
            src="/images/story.svg"
            alt="Illustration of the coffee shop counter with shelves and warm lamps"
            width={800}
            height={700}
            className="h-auto w-full"
          />
        </div>
        <div className="story md:order-1">
          <h2 id="story-title" className="font-display text-3xl font-bold text-espresso md:text-4xl">
            Our story
          </h2>
          <p className="mt-4 text-roast">
            Daily Brew started as a tiny window kiosk with one espresso machine. Our idea was simple: make
            coffee that people can trust every day, from the first cup in the morning to the last one
            before closing.
          </p>
          <p className="mt-3 text-roast">
            Today we still choose our beans carefully, bake pastries in the morning and keep the menu short.
            We prefer to do a few things well. Not only do we serve coffee, but we also give students and
            neighbours a calm place to stay.
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-latte p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-roast">{f.label}</dt>
                <dd className="font-display text-2xl font-bold text-terracotta">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
