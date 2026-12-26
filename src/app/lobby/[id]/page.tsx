import type { Metadata } from "next";
import { Suspense } from "react";
import { LobbyDetail } from "@/components/LobbyDetail";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Lobby",
    description: "Szczegóły grupy Galaxy Lobby — opis, kryteria i opłata za dołączenie.",
    alternates: { canonical: `/lobby/${id}` },
  };
}

export default async function LobbyDetailPage({ params }: Props) {
  const { id } = await params;
  const lobbyId = Number(id);
  return (
    <div className="min-h-dvh bg-black pt-16">
      <Suspense fallback={<p className="px-4 py-10 text-sm text-white/60">Ładowanie…</p>}>
        <LobbyDetail lobbyId={Number.isInteger(lobbyId) ? lobbyId : 0} />
      </Suspense>
    </div>
  );
}
