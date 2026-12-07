import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://hidefileonline.com", lastModified: new Date(), priority: 1.0 },
    { url: "https://hidefileonline.com", lastModified: new Date(), priority: 0.8 },
    { url: "https://hidefileonline.com", lastModified: new Date(), priority: 0.8 },
  ];
}
