import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tender Assistant KZ",
    short_name: "Tender KZ",
    description: "Мобильный помощник поставщика для закупок Казахстана",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f7fb",
    theme_color: "#172b4d",
    lang: "ru",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon.png", sizes: "1024x1024", type: "image/png", purpose: "any" }
    ]
  };
}
