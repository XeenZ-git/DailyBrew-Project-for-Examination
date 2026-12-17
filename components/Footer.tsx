export default function Footer() {
  return (
    <footer id="contacts" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-display text-2xl font-bold">
            Daily<span className="text-caramel">Brew</span>
          </p>
          <p className="mt-2 text-sm text-cream/80">
            A demonstration website for the course &quot;Introduction to Web Design&quot;.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Contacts</h2>
          <address className="mt-2 space-y-1 text-sm not-italic text-cream/90">
            <p>Kizatova 9D, Petropavlovsk</p>
            <p>
              <a href="tel:+77001234567" className="underline hover:text-caramel focus-visible:outline-2 focus-visible:outline-caramel">
                +7 700 123 45 67
              </a>
            </p>
            <p>
              <a href="mailto:hello@dailybrew.example" className="underline hover:text-caramel focus-visible:outline-2 focus-visible:outline-caramel">
                dailybrew@example.com
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Opening hours</h2>
          <ul className="mt-2 space-y-1 text-sm text-cream/90">
            <li>Mon – Fri: 07:30 – 21:00</li>
            <li>Sat – Sun: 09:00 – 22:00</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15 px-4 py-4 text-center text-sm text-cream/80">
        © 2026 Daily Brew ·{" "}
        <a
          href="https://github.com/your-username/daily-brew"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-caramel focus-visible:outline-2 focus-visible:outline-caramel"
        >
          GitHub repository
        </a>
      </div>
    </footer>
  );
}
