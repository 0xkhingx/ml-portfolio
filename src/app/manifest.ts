import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "0xkhingx",
    short_name: "0xkhingx",
    description:
      "Dre (0xkhingx) is a software engineer building end-to-end products across the web and machine learning.",
    start_url: "/",
    display: "standalone",
    background_color: "#141415",
    theme_color: "#141415",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
