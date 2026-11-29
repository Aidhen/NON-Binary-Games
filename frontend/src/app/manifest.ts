import type { MetadataRoute } from "next";

// Colours of the light theme (--bg in globals.css). The icons sit in public/ because a manifest needs fixed
// addresses, and the ones Next.js serves for app/icon carry a hash.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "(non)BinaryGames",
    short_name: "(non)BinaryGames",
    description: "Calm games to play together in real time. Open a room, share the link and pick a box.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f0f7",
    theme_color: "#f3f0f7",
    icons: [
      { src: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon-180.png", sizes: "180x180", type: "image/png" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
