import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      {/* SEO H1 — visually hidden, crawlable. The hero is intentionally text-free. */}
      <h1 className="sr-only">
        Malayaan Photography — Best Wedding, Pre-Wedding, Maternity & Event
        Photographer in Madurai, Melur, Chennai, Tirunelveli,
        Kanyakumari, Kodaikanal and across Tamil Nadu
      </h1>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Process />
      <Contact />
      <WhatsAppFloat />
    </>
  );
}
