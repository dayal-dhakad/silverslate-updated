import type { MetadataRoute } from "next";

import { images } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (src: string) => `${siteConfig.url}${src}`;
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [images.wsTitle, images.wsLegacy, images.characterUniverse, images.krishna, images.forest].map((i) => abs(i.src)),
    },
  ];
}
