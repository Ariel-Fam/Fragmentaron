import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fragmentaron — The First Consciousness",
    short_name: "Fragmentaron",
    description: "An interactive cosmic manuscript about the One becoming the Many.",
    start_url: "/",
    display: "standalone",
    background_color: "#070708",
    theme_color: "#aa82ff",
  };
}
