import { BasketProvider } from "@/components/BasketProvider";
import BasketDrawer from "@/components/BasketDrawer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import MenuSection from "@/components/MenuSection";
import Offers from "@/components/Offers";
import Testimonials from "@/components/Testimonials";
import ReservationForm from "@/components/ReservationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <BasketProvider>
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-espresso"
      >
        Skip to menu
      </a>
      <Header />
      <main>
        <Hero />
        <Story />
        <MenuSection />
        <Offers />
        <Testimonials />
        <ReservationForm />
      </main>
      <Footer />
      <BasketDrawer />
    </BasketProvider>
  );
}
