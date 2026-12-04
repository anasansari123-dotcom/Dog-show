import CtaBand from "@/components/CtaBand";
import Hero from "@/components/Hero";
import HomeExplore from "@/components/HomeExplore";
import Judges from "@/components/Judges";
import LocalSeo from "@/components/LocalSeo";
import Marquee from "@/components/Marquee";
import PastHighlights from "@/components/PastHighlights";
import Videos from "@/components/Videos";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HomeExplore />
      <Judges />
      <PastHighlights />
      <Videos />
      <LocalSeo />
      <CtaBand />
    </>
  );
}
