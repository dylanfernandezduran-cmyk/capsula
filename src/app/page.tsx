import { Hero } from "@/components/Hero";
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
  );
}
