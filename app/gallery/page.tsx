import type { Metadata } from "next";

import GalleryExperience from "@/components/pages/gallery/GalleryExperience";
import { homeContent } from "@/content/content";
import { galleryContent } from "@/content/gallery/gallery";
import { readGalleryImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: galleryContent.meta.title,
  description: galleryContent.meta.description,
};

export default async function GalleryPage() {
  const images = await readGalleryImages();

  return (
    <GalleryExperience
      brand={homeContent.brand}
      content={galleryContent}
      ctaLabel={homeContent.ctaLabel}
      images={images}
      navigation={homeContent.navigation}
    />
  );
}
