import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Cartes from "@/components/sections/Cartes";
import Galerie from "@/components/sections/Galerie";
import QuiSommesNous from "@/components/sections/QuiSommesNous";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Cartes />
        <Galerie />
        <QuiSommesNous />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
