import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import FeaturedCauses from "@/components/FeaturedCauses";
import GiveLove from "@/components/GiveLove";
import HandsHeart from "@/components/HandsHeart";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedCauses />
      <GiveLove />
      <HowItWorks />
      <FAQ />
      <HandsHeart />
    </>
  );
}
