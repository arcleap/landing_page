import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Beliefs } from "@/components/Beliefs";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1">
        <Hero />
        <Beliefs />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
