import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Galaxy Music Club",
    short_name: "Galaxy",
    description:
      "Aplikacja Galaxy: lobby, eventy, bar i konto gościa Galaxy Music Club Gdańsk.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "pl",
    categories: ["entertainment", "lifestyle"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Galaxy Lobby",
        short_name: "Lobby",
        url: "/app/lobby",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Wydarzenia",
        short_name: "Wydarzenia",
        url: "/app/eventy",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Konto",
        short_name: "Konto",
        url: "/app/konto",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
