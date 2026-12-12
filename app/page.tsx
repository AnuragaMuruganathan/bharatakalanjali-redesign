import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import { About, Approach, Contact, Faculty, Footer, Founders, Gallery, Happenings, Productions, Programs } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Founders />
        <Approach />
        <Programs />
        <Faculty />
        <Productions />
        <Gallery />
        <Happenings />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
