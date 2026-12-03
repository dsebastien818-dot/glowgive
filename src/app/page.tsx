import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import MissionReveal from "@/components/MissionReveal";
import ImpactStory from "@/components/ImpactStory";
import Stats from "@/components/Stats";
import FeaturedCauses from "@/components/FeaturedCauses";
import GiveLove from "@/components/GiveLove";
import HandsHeart from "@/components/HandsHeart";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionReveal />
      <ImpactStory />
      <Stats />
      <FeaturedCauses />
      <GiveLove />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <HandsHeart />
    </>
  );
}
