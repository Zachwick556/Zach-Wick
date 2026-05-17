import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zach Wick Job Agent",
    short_name: "Job Agent",
    description: "Private quality-first job review and application dashboard.",
    start_url: "/job-agent",
    scope: "/job-agent",
    display: "standalone",
    orientation: "portrait",
    background_color: "#05070c",
    theme_color: "#05070c",
    icons: [
      {
        src: "/job-agent-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/job-agent-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
