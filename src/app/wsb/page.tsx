import type { Metadata } from "next";
import { CampusPosterScanner } from "@/components/CampusPosterScanner";

export const metadata: Metadata = {
  title: "WSB",
  description: "Zeskanuj plakat z kodem WSB.",
  robots: { index: false, follow: false },
};

export default function WsbPage() {
  return (
    <div className="galaxy-bg min-h-dvh">
      <CampusPosterScanner campus="wsb" />
    </div>
  );
}
