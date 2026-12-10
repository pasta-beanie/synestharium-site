import type { MetadataRoute } from "next";

// Lets phones save the site to the home screen with its own name, icon and colours.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Synestharium",
    short_name: "Synestharium",
    description: "Short audiovisual pieces on consciousness, the mind and the nature of reality.",
    start_url: "/transmissions",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
