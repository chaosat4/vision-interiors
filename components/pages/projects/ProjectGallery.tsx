"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import Pagination from "@/components/ui/Pagination";
import { bentoPlacements, bentoStyle } from "@/lib/bento";
import type { ProjectImage } from "@/lib/projects";

import styles from "./ProjectDetail.module.css";

const IMAGES_PER_PAGE = 12;

type ProjectGalleryProps = {
  images: ProjectImage[];
};

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const totalPages = Math.max(1, Math.ceil(images.length / IMAGES_PER_PAGE));
  const start = (page - 1) * IMAGES_PER_PAGE;
  const pageImages = images.slice(start, start + IMAGES_PER_PAGE);
  const placements = bentoPlacements(pageImages.length);

  return (
    <div ref={sectionRef}>
      <div className={styles.galleryGrid} key={page}>
        {pageImages.map((image, index) => (
          <figure
            className={styles.galleryItem}
            key={image.src}
            style={bentoStyle(placements[index])}
          >
            <Image
              alt={image.alt}
              className={styles.galleryImage}
              fill
              sizes="(max-width: 720px) 94vw, (max-width: 1100px) 50vw, 60vw"
              src={image.src}
            />
            <figcaption>
              <span>{String(start + index + 1).padStart(2, "0")}</span>
              {image.alt}
            </figcaption>
          </figure>
        ))}
      </div>

      <Pagination
        currentPage={page}
        label="Project images pagination"
        onPageChange={(next) => {
          setPage(next);
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        totalPages={totalPages}
      />
    </div>
  );
}
