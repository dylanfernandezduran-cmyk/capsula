import { Hero } from "@/components/Hero";
import { ForWomen } from "@/components/ForWomen";
import {
  ActivitySection,
  BrandCollections,
  MoreBrands,
  EdicionSection,
  IconosSection,
  InventoryNote,
  LookCampaign,
  Manifesto,
  MoodboardSection,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <ForWomen>
      <div className="page-enter">
        <InventoryNote />
        <Hero />
        <IconosSection />
        <LookCampaign />
        <BrandCollections />
        <MoreBrands />
        <EdicionSection />
        <MoodboardSection />
        <ActivitySection />
        <Manifesto />
      </div>
    </ForWomen>
  );
}
