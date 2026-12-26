import type { Metadata } from "next";
import { LobbyBrowse } from "@/components/LobbyBrowse";

export const metadata: Metadata = {
  title: "Lobby",
  description:
    "Galaxy Lobby — dołącz do grupy, poznaj ekipę i podziel butelkę. Darmowe wejście do Galaxy Music Club Gdańsk.",
  alternates: { canonical: "/lobby" },
};

export default function LobbyPage() {
  return (
    <div className="min-h-dvh bg-black pt-16">
      <LobbyBrowse />
    </div>
  );
}
