import { Hero } from "@/components/Hero";
import {
  ActivitySection,
  BrandCollections,
  CategorySection,
  EdicionSection,
  IconosSection,
  InventoryNote,
  LookCampaign,
  Manifesto,
  MoreBrands,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <div className="page-enter">
      <InventoryNote />
      <Hero />
      <CategorySection />
      <IconosSection />
      <LookCampaign />
      <ActivitySection />
      <EdicionSection />
      <BrandCollections />
      <MoreBrands />
      <Manifesto />
    </div>
  );
}
