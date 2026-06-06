import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ParallaxBand } from "@/components/ParallaxBand";
import { Showcase } from "@/components/Showcase";
import { Portfolio } from "@/components/Portfolio";
import { Rental } from "@/components/Rental";
import { SalaPosa } from "@/components/SalaPosa";
import { Contact } from "@/components/Contact";
import { Ticker } from "@/components/Ticker";
import { Watermark } from "@/components/Watermark";
import cameras from "@/assets/parallax-cameras.jpg";
import control from "@/assets/parallax-controlroom.jpg";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Services />
      <ParallaxBand
        image={cameras}
        kicker="· 03 / Multicam Fleet"
        title="12 corpi macchina. Una sola visione."
        subtitle="Una flotta URSA Broadcast G2 sincronizzata, gestita in fibra ottica, pronta per i palchi più grandi del mondo."
        height="80vh"
        speed={0.35}
      />
      <Showcase />
      <Portfolio />
      <ParallaxBand
        image={control}
        kicker="· Control Room"
        title="Tutto passa dalla regia."
        subtitle="Sala regia mobile a bassissima latenza · monitoring multiview · streaming planet-scale."
        height="70vh"
        speed={0.3}
      />
      <SalaPosa />
      <Rental />
      <Ticker />
      <Contact />
      <Watermark />
    </main>
  );
}
