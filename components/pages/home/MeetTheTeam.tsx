"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";

import type { TeamContent } from "@/content/content";

import styles from "./MeetTheTeam.module.css";

type MeetTheTeamProps = {
  team: TeamContent;
};

export default function MeetTheTeam({ team }: MeetTheTeamProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mediaRef = useRef<HTMLDivElement>(null);
  const safeActiveIndex =
    team.members.length > 0 ? Math.min(activeIndex, team.members.length - 1) : 0;

  const trackStyle = useMemo(
    () =>
      ({
        transform: `translateY(-${safeActiveIndex * 100}%)`,
      }) as CSSProperties,
    [safeActiveIndex],
  );

  const hasBios = team.members.some((member) => Boolean(member.bio));

  if (team.members.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} id="team">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2>{team.heading}</h2>
          <p className={styles.description}>{team.description}</p>
        </header>

        <div className={styles.layout}>
          <ul className={styles.memberList}>
            {team.members.map((member, index) => {
              const isActive = index === safeActiveIndex;

              return (
                <li className={styles.memberRow} data-active={isActive} key={member.slug}>
                  <button
                    className={styles.memberButton}
                    onFocus={() => {
                      setActiveIndex(index);
                    }}
                    onClick={() => {
                      setActiveIndex(index);

                      // Stacked (mobile) layout: the portrait sits above the list, so bring it into view.
                      if (window.matchMedia("(max-width: 980px)").matches) {
                        mediaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    onMouseEnter={() => {
                      setActiveIndex(index);
                    }}
                    type="button"
                  >
                    <span className={styles.role}>{member.role}</span>
                    <span className={styles.name}>{member.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className={styles.mediaColumn} ref={mediaRef}>
            <div className={styles.imageFrame}>
              <div className={styles.imageTrack} style={trackStyle}>
                {team.members.map((member) => (
                  <figure className={styles.imagePanel} key={`image-${member.slug}`}>
                    {/* Eager: every portrait is ready before its name is hovered. */}
                    <Image
                      alt={member.imageAlt}
                      className={styles.image}
                      fill
                      loading="eager"
                      sizes="(max-width: 980px) 28rem, 27.2rem"
                      src={member.imageUrl}
                    />
                  </figure>
                ))}
              </div>
            </div>

            {hasBios ? (
              <div className={styles.bioStack}>
                {team.members.map((member, index) => {
                  const isActive = index === safeActiveIndex;

                  return (
                    <div
                      aria-hidden={!isActive}
                      className={styles.bio}
                      data-active={isActive}
                      key={`bio-${member.slug}`}
                    >
                      <p className={styles.bioName}>
                        {member.name}
                        <span className={styles.bioRole}>{member.role}</span>
                      </p>
                      {member.bio ? <p className={styles.bioText}>{member.bio}</p> : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
