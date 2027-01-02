import Hero from "../components/Hero";
import IntroSection from "../components/IntroSection";
import CategoryMosaic from "../components/CategoryMosaic";
import CategoryCarousels from "../components/CategoryCarousels";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <CategoryMosaic />
      <CategoryCarousels />
    </>
  );
}
