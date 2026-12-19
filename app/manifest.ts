import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND.name} — ${BRAND.category}`,
    short_name: BRAND.name,
    description: BRAND.footerDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#08090b",
    theme_color: "#08090b",
    icons: [
      {
        src: "/icon.png",
        sizes: "267x267",
        type: "image/png",
      },
    ],
  };
}
