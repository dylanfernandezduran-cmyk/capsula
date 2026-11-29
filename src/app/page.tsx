import { Hero } from "@/components/Hero";
import { Runway } from "@/components/Runway";
import {
  ActivitySection,
  BrandCollections,
  EdicionSection,
  IconosSection,
  InventoryNote,
  Manifesto,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <div className="page-enter">
      <InventoryNote />
      <Hero />
      <Manifesto />
      <Runway />
      <IconosSection />
      <BrandCollections />
      <ActivitySection />
      <EdicionSection />
    </div>
  );
}
