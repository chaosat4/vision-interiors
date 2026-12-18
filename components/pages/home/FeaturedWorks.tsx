"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { FeaturedWorksContent } from "@/lib/projects";

import styles from "./FeaturedWorks.module.css";

type FeaturedWorksProps = {
  featuredWorks: FeaturedWorksContent;
};

const AUTOPLAY_INTERVAL_MS = 3000;
const SWIPE_THRESHOLD_PX = 40;

export default function FeaturedWorks({ featuredWorks }: FeaturedWorksProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const itemCount = featuredWorks.items.length;
  const safeActiveIndex = itemCount > 0 ? Math.min(activeIndex, itemCount - 1) : 0;

  const goTo = useCallback(
    (index: number) => {
      if (itemCount === 0) {
        return;
      }

      setActiveIndex(((index % itemCount) + itemCount) % itemCount);
    },
    [itemCount],
  );

  const goNext = useCallback(() => {
    goTo(safeActiveIndex + 1);
  }, [goTo, safeActiveIndex]);

  const goPrevious = useCallback(() => {
    goTo(safeActiveIndex - 1);
  }, [goTo, safeActiveIndex]);

  // Bring the active card to the start of the track. Only the track scrolls; the page never moves.
  useEffect(() => {
    const track = trackRef.current;
    const card = track?.children[safeActiveIndex] as HTMLElement | undefined;

    if (!track || !card) {
      return;
    }

    const paddingStart = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: card.offsetLeft - paddingStart });
  }, [safeActiveIndex]);

  // Keep the active card aligned when the viewport changes size.
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      const card = track?.children[safeActiveIndex] as HTMLElement | undefined;

      if (!track || !card) {
        return;
      }

      const paddingStart = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({ left: card.offsetLeft - paddingStart, behavior: "instant" });
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [safeActiveIndex]);

  // Advance every 3s. The timer restarts after any manual move, and waits while
  // the visitor is hovering or focused on a card.
  useEffect(() => {
    if (itemCount <= 1 || isPaused) {
      return;
    }

    const timer = window.setTimeout(goNext, AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [goNext, isPaused, itemCount, safeActiveIndex]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      return;
    }

    swipeStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const startX = swipeStartXRef.current;
    swipeStartXRef.current = null;

    if (startX === null) {
      return;
    }

    const distance = event.clientX - startX;

    if (Math.abs(distance) < SWIPE_THRESHOLD_PX) {
      return;
    }

    if (distance < 0) {
      goNext();
    } else {
      goPrevious();
    }
  };

  const activeWork = featuredWorks.items[safeActiveIndex];

  return (
    <section className={styles.section} id="works">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{featuredWorks.eyebrow}</p>
          <h2>{featuredWorks.heading}</h2>
          <p className={styles.description}>{featuredWorks.description}</p>
        </header>

        <div
          className={styles.scroller}
          onBlur={() => {
            setIsPaused(false);
          }}
          onFocus={() => {
            setIsPaused(true);
          }}
          onMouseEnter={() => {
            setIsPaused(true);
          }}
          onMouseLeave={() => {
            setIsPaused(false);
          }}
        >
          <div
            className={styles.track}
            onPointerCancel={() => {
              swipeStartXRef.current = null;
            }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            ref={trackRef}
          >
            {featuredWorks.items.map((item, index) => {
              const cardStyle = {
                "--delay": `${index * 120}ms`,
              } as CSSProperties;
              const mediaStyle = {
                backgroundImage: `url(${item.imageUrl})`,
              } as CSSProperties;

              return (
                <Link
                  aria-label={`View project: ${item.title}`}
                  className={styles.card}
                  data-active={index === safeActiveIndex}
                  draggable={false}
                  href={item.href}
                  key={item.slug}
                  onFocus={() => {
                    goTo(index);
                  }}
                  style={cardStyle}
                >
                  <div aria-label={item.title} className={styles.media} role="img" style={mediaStyle} />

                  <div className={styles.cardFooter}>
                    <p className={styles.projectLink}>View Project →</p>

                    <div className={styles.metaRow}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{item.location}</span>
                      <span>{item.year}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {itemCount > 1 ? (
          <div className={styles.controls}>
            <button
              aria-label="Previous project"
              className={styles.arrow}
              onClick={goPrevious}
              type="button"
            >
              <span aria-hidden>←</span>
            </button>
            <p aria-live="polite" className={styles.counter}>
              {String(safeActiveIndex + 1).padStart(2, "0")}
              <span> / {String(itemCount).padStart(2, "0")}</span>
            </p>
            <button
              aria-label="Next project"
              className={styles.arrow}
              onClick={goNext}
              type="button"
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        ) : null}

        {activeWork ? (
          <div className={styles.activeBrief} key={activeWork.slug}>
            <p className={styles.activeBriefMeta}>
              {activeWork.title} | {activeWork.location} | {activeWork.year}
            </p>
            <p className={styles.activeBriefText}>{activeWork.brief}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
