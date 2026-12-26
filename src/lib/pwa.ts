export function isGalaxyAppPath(pathname: string | null | undefined): boolean {
  return Boolean(pathname && (pathname === "/app" || pathname.startsWith("/app/")));
}

export function galaxyAccountPath(pathname: string | null | undefined): string {
  return isGalaxyAppPath(pathname) ? "/app/konto" : "/konto";
}

export function galaxyLobbyPath(pathname: string | null | undefined): string {
  return isGalaxyAppPath(pathname) ? "/app/lobby" : "/lobby";
}

export function galaxyLobbyDetailPath(
  pathname: string | null | undefined,
  lobbyId: number,
): string {
  return `${galaxyLobbyPath(pathname)}/${lobbyId}`;
}
