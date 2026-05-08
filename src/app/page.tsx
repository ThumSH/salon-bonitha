import { Navbar }           from "../components/Navbar";
import { Hero }             from "../components/Hero";
import { IntroSection }     from "../components/IntroSection";
import { Marquee }          from "../components/Marquee";
import { FeaturedWork }     from "../components/FeaturedWork";
import { BrandStory }       from "../components/BrandStory";
import { Services }         from "../components/Services";
import { CelebritySection } from "../components/CelebritySection";
import { Testimonials }     from "../components/Testimonials";
import { Awards }           from "../components/Awards";
import { Press }            from "../components/Press";
import { BookingCTA }       from "../components/BookingCTA";
import { Footer }           from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Chapter 1 — The First Impression */}
        <Hero />

        {/* Chapter 1.5 — The Philosophy */}
        <IntroSection />

        {/* Brand world ticker */}
        <Marquee />

        {/* Chapter 2 — The Portfolio */}
        <FeaturedWork />

        {/* Chapter 3 — The Legacy */}
        <BrandStory />

        {/* Palette-cleanser ticker (dark) */}
        <Marquee theme="dark" />

        {/* Chapter 4 — The Atelier */}
        <Services />

        {/* Chapter 5 — The Icons */}
        <CelebritySection />

        {/* Chapter 6 — The Voices */}
        <Testimonials />

        {/* Chapter 6.5 — The History & Persistence */}
        <Awards />

        {/* Chapter 7 — The Recognition */}
        <Press />

        {/* Chapter 8 — The Invitation */}
        <BookingCTA />
      </main>

      <Footer />
    </>
  );
}
