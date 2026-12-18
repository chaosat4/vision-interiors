"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";

import Pagination from "@/components/ui/Pagination";
import SiteNav from "@/components/ui/SiteNav";
import type { NavigationItem } from "@/content/content";
import { bentoPlacements, bentoStyle } from "@/lib/bento";
import type {
  ProjectFilter,
  ProjectItem,
  ProjectsPageContent,
} from "@/lib/projects";
import {
  getProjectsViewServerSnapshot,
  getProjectsViewSnapshot,
  parseProjectsView,
  saveProjectsScroll,
  saveProjectsView,
  subscribeProjectsView,
  takeProjectsScroll,
} from "@/lib/projectsViewState";

import styles from "./ProjectsExperience.module.css";

type ProjectsExperienceProps = {
  content: ProjectsPageContent;
  projects: ProjectItem[];
  brand: {
    topLine: string;
    bottomLine: string;
  };
  navigation: NavigationItem[];
  ctaLabel: string;
};

const PROJECTS_PER_PAGE = 12;

export default function ProjectsExperience({
  content,
  projects,
  brand,
  navigation,
  ctaLabel,
}: ProjectsExperienceProps) {
  const collectionRef = useRef<HTMLDivElement>(null);

  // Filter and page persist for the tab, so returning from a project shows the same view.
  const storedView = useSyncExternalStore(
    subscribeProjectsView,
    getProjectsViewSnapshot,
    getProjectsViewServerSnapshot,
  );
  const { filter: storedFilter, page: storedPage } = parseProjectsView(storedView);
  const activeFilter: ProjectFilter =
    content.filters.find((filter) => filter.slug === storedFilter)?.slug ?? "all";

  const setView = useCallback((filter: ProjectFilter, nextPage: number) => {
    saveProjectsView({ filter, page: nextPage });
  }, []);

  // Coming back from a project: put the visitor back where they were.
  // Two frames lets the stored view render and the router finish its own scroll first.
  useEffect(() => {
    const top = takeProjectsScroll();

    if (top === null) {
      return;
    }

    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        window.scrollTo({ top, behavior: "instant" });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, []);

  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter, projects],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(visibleProjects.length / PROJECTS_PER_PAGE),
  );
  const page = Math.min(storedPage ?? 1, totalPages);
  const pageStart = (page - 1) * PROJECTS_PER_PAGE;
  const pagedProjects = visibleProjects.slice(
    pageStart,
    pageStart + PROJECTS_PER_PAGE,
  );
  const placements = bentoPlacements(pagedProjects.length);

  const heroImage = content.heroImage ?? projects[0]?.imageUrl;

  return (
    <section className={styles.page} id="top">
      <div aria-hidden className={styles.texture} />

      <div className={styles.navWrap}>
        <SiteNav
          brand={brand}
          brandHref="/"
          ctaLabel={ctaLabel}
          linkBase="/"
          navigation={navigation}
        />
      </div>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1>{content.heading}</h1>
          <p className={styles.description}>{content.description}</p>
        </div>

        {heroImage ? (
          <div aria-hidden className={styles.heroMedia}>
            <Image
              alt=""
              className={styles.heroImage}
              fill
              priority
              sizes="(max-width: 800px) 88vw, 42vw"
              src={heroImage}
            />
            <span className={styles.heroMediaVeil} />
            <span className={styles.heroNumber}>01</span>
          </div>
        ) : null}

        <p aria-hidden className={styles.ghostWord}>
          Projects
        </p>
      </header>

      <div className={styles.collection} ref={collectionRef}>
        <div className={styles.collectionHeader}>
          <p className={styles.collectionLabel}>{content.collectionLabel}</p>

          <div
            aria-label={content.filtersLabel}
            className={styles.filters}
            role="group"
          >
            {content.filters.map((category) => (
              <button
                aria-pressed={activeFilter === category.slug}
                className={styles.filter}
                data-active={activeFilter === category.slug}
                key={category.slug}
                onClick={() => {
                  setView(category.slug, 1);
                }}
                type="button"
              >
                {category.label}
              </button>
            ))}
          </div>

          <p aria-live="polite" className={styles.resultCount}>
            {String(visibleProjects.length).padStart(2, "0")} Projects
          </p>
        </div>

        {visibleProjects.length > 0 ? (
          <div className={styles.grid} key={`${activeFilter}-${page}`}>
            {pagedProjects.map((project, index) => (
              <Link
                aria-label={`View ${project.title}`}
                className={styles.card}
                href={project.href}
                key={project.slug}
                onClick={saveProjectsScroll}
                style={
                  {
                    ...bentoStyle(placements[index]),
                    "--card-delay": `${index * 85}ms`,
                  } as CSSProperties
                }
              >
                <Image
                  alt={project.imageAlt}
                  className={styles.cardImage}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 680px) 94vw, (max-width: 1024px) 50vw, 42vw"
                  src={project.imageUrl}
                />
                <span aria-hidden className={styles.cardVeil} />

                <span className={styles.cardIndex}>
                  {String(pageStart + index + 1).padStart(2, "0")}
                </span>

                <span className={styles.cardCopy}>
                  <span className={styles.cardCategory}>{project.categoryLabel}</span>
                  <span className={styles.cardTitle}>{project.title}</span>
                  <span className={styles.cardMeta}>
                    {[project.location, project.year].filter(Boolean).join(" / ") ||
                      `${project.gallery.length} images`}
                  </span>
                </span>

                <span aria-hidden className={styles.cardArrow}>
                  ↗
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className={styles.empty}>{content.emptyMessage}</p>
        )}

        <Pagination
          currentPage={page}
          label="Projects pagination"
          onPageChange={(next) => {
            setView(activeFilter, next);
            collectionRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
          totalPages={totalPages}
        />
      </div>
    </section>
  );
}
