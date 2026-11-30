import type { Metadata } from "next";
import { Runway } from "@/components/Runway";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Looks armados con fotografías oficiales. Señala un punto para ver la prenda. Lookbook independiente.",
};

export default function PasarelaPage() {
  return (
      <div className="page-enter">
        <Runway standalone />
      </div>
  );
}
