import { Suspense } from "react";
import { LobbyDetail } from "@/components/LobbyDetail";

type Props = { params: Promise<{ id: string }> };

export default async function GalaxyAppLobbyDetailPage({ params }: Props) {
  const { id } = await params;
  const lobbyId = Number(id);
  return (
    <Suspense fallback={<p className="px-4 py-6 text-sm text-galaxy-muted">Ładowanie…</p>}>
      <LobbyDetail lobbyId={Number.isInteger(lobbyId) ? lobbyId : 0} />
    </Suspense>
  );
}
