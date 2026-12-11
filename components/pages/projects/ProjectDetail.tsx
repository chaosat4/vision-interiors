import Image from "next/image";
import Link from "next/link";

import ProjectGallery from "@/components/pages/projects/ProjectGallery";
import SiteNav from "@/components/ui/SiteNav";
import type { NavigationItem } from "@/content/content";
import type { ProjectItem } from "@/lib/projects";

import styles from "./ProjectDetail.module.css";

type ProjectDetailProps = {
  project: ProjectItem;
  nextProject: ProjectItem;
  projectNumber: number;
  brand: {
    topLine: string;
    bottomLine: string;
  };
  navigation: NavigationItem[];
  ctaLabel: string;
};

export default function ProjectDetail({
  project,
  nextProject,
  projectNumber,
  brand,
  navigation,
  ctaLabel,
}: ProjectDetailProps) {
  const heroMeta = [project.location, project.year].filter(Boolean).join(" / ");

  return (
    <article className={styles.page}>
      <section className={styles.hero} id="top">
        <Image
          alt={project.imageAlt}
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
          src={project.imageUrl}
        />
        <div aria-hidden className={styles.heroVeil} />

        <div className={styles.navWrap}>
          <SiteNav
            brand={brand}
            brandHref="/"
            ctaLabel={ctaLabel}
            linkBase="/"
            navigation={navigation}
          />
        </div>

        <div className={styles.heroCopy}>
          <p className={styles.kicker}>
            {project.categoryLabel} / {String(projectNumber).padStart(2, "0")}
          </p>
          <h1>{project.title}</h1>
          {heroMeta ? <p className={styles.heroMeta}>{heroMeta}</p> : null}
        </div>

        <a className={styles.scrollCue} href="#overview" aria-label="Read project overview">
          <span aria-hidden>↓</span>
        </a>
      </section>

      <section className={styles.overview} id="overview">
        <div className={styles.overviewInner}>
          <p className={styles.sectionIndex}>01 / The Project</p>

          <div className={styles.overviewCopy}>
            <p className={styles.lead}>{project.brief}</p>
            <div className={styles.paragraphs}>
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <dl className={styles.facts}>
            <div>
              <dt>Category</dt>
              <dd>{project.categoryLabel}</dd>
            </div>
            {project.location ? (
              <div>
                <dt>Location</dt>
                <dd>{project.location}</dd>
              </div>
            ) : null}
            {project.year ? (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            ) : null}
            {project.area ? (
              <div>
                <dt>Area</dt>
                <dd>{project.area}</dd>
              </div>
            ) : null}
            <div>
              <dt>Images</dt>
              <dd>{project.gallery.length}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{project.services.join(" / ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <header className={styles.galleryHeader}>
          <p className={styles.sectionIndex}>02 / Visual Study</p>
          <h2>Material, Light, And Atmosphere</h2>
        </header>

        <ProjectGallery images={project.gallery} />
      </section>

      <Link className={styles.nextProject} href={nextProject.href}>
        <Image
          alt=""
          className={styles.nextImage}
          fill
          sizes="100vw"
          src={nextProject.imageUrl}
        />
        <span aria-hidden className={styles.nextVeil} />
        <span className={styles.nextCopy}>
          <span className={styles.nextLabel}>Next Project</span>
          <span className={styles.nextTitle}>{nextProject.title}</span>
          <span className={styles.nextMeta}>
            {[nextProject.categoryLabel, nextProject.location].filter(Boolean).join(" / ")}
          </span>
        </span>
        <span aria-hidden className={styles.nextArrow}>→</span>
      </Link>
    </article>
  );
}
