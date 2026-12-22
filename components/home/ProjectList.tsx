"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import {
  joinSkills,
  noteClass,
  pipeClass,
  rowClass,
  midOnly,
  wideOnly,
  type PhoneLayout,
} from "@/components/home/Rows";
import { PhoneRow } from "@/components/home/PhoneRow";
import type { Project } from "@/content/projects/types";
import { colorFade } from "@/lib/styles";

// The preview sits to the right of the 740px column, so it only fits on a
// wide window. Below this it is not rendered at all, which also keeps phones
// from downloading the keyboard video.
const WIDE = "(min-width: 1200px)";

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useIsWide() {
  return useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => false
  );
}

export default function ProjectList({
  projects,
  className,
  layout,
}: {
  layout: PhoneLayout;
  projects: Project[];
  className?: string;
}) {
  // `hover` is the row under the pointer right now; the other rows dim.
  // `shown` is the preview on display, which stays after the pointer leaves.
  const [hover, setHover] = useState<string | null>(null);
  const [shown, setShown] = useState(projects[0].slug);
  const wide = useIsWide();
  const compact = layout !== "now";
  const current = projects.find((p) => p.slug === shown) ?? projects[0];

  return (
    <section className={cn("relative mt-[52px]", className)}>
      <h2 className="mb-2 text-[13px] text-muted">Projects</h2>

      <div
        onPointerLeave={() => setHover(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHover(null);
        }}
      >
        {projects.map((project) => {
          const on = hover === project.slug;
          const dim = hover !== null && !on;
          const select = () => {
            setHover(project.slug);
            setShown(project.slug);
          };
          // A tap on a touchscreen fires pointerenter too. Only a mouse
          // should dim the other rows, so a tap just opens the project.
          const onPointerEnter = (event: PointerEvent) => {
            if (event.pointerType === "mouse") select();
          };
          const row = (
            <>
              <span>
                <span
                  className={cn(
                    "font-medium",
                    colorFade,
                    on ? "text-white" : dim ? "text-muted" : "text-primary"
                  )}
                >
                  {project.title}
                </span>
                {project.externalUrl && (
                  <span aria-hidden className="ml-1 text-muted">
                    ↗
                  </span>
                )}
                <span
                  className={cn(
                    "ml-2.5",
                    compact && midOnly,
                    colorFade,
                    on ? "text-body" : dim ? "text-dim" : "text-secondary"
                  )}
                >
                  {project.line}
                </span>
                <span aria-hidden className={cn(pipeClass, compact && "max-md:hidden")}>
                  |
                </span>
                <span
                  className={cn(
                    compact && wideOnly,
                    colorFade,
                    on ? "text-secondary" : dim ? "text-dim" : "text-muted"
                  )}
                >
                  {joinSkills(project.skills)}
                </span>
              </span>
              <span
                className={cn(
                  noteClass,
                  colorFade,
                  layout === "skill" && "max-sm:sr-only",
                  on ? "text-body" : dim && "text-dim"
                )}
              >
                {project.year}
              </span>
              {layout === "skill" && (
                <span aria-hidden className="text-[13px] text-muted sm:hidden">
                  {project.skills[0]}
                </span>
              )}
            </>
          );

          if (layout === "open") {
            return (
              <PhoneRow
                key={project.slug}
                layout="open"
                name={project.title}
                detail={project.line}
                note={project.year}
                skills={project.skills}
                href={project.externalUrl ?? `/projects/${project.slug}`}
                external={!!project.externalUrl}
              />
            );
          }

          return project.externalUrl ? (
            <a
              key={project.slug}
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(rowClass, compact && "relative max-[359px]:gap-3")}
              onPointerEnter={onPointerEnter}
              onFocus={select}
            >
              {row}
            </a>
          ) : (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={cn(rowClass, compact && "relative max-[359px]:gap-3")}
              onPointerEnter={onPointerEnter}
              onFocus={select}
            >
              {row}
            </Link>
          );
        })}
      </div>

      {wide && (
        <aside
          aria-hidden
          className="absolute left-[calc(100%+48px)] top-[29px] w-[360px]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-border bg-surface">
            {projects.map((project) => {
              const { preview } = project;
              const layer = cn(
                // A 200ms crossfade with a 2px blur on the outgoing image, which
                // hides the moment both pictures show at half strength.
                "absolute inset-0 h-full w-full transition-[opacity,filter] duration-200 ease-out",
                project.slug === shown ? "opacity-100" : "opacity-0 blur-[2px]",
                preview.type === "drawing" ? "object-contain" : "object-cover",
                preview.position
              );
              return preview.type === "video" ? (
                <video
                  key={project.slug}
                  src={preview.src}
                  poster={preview.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className={layer}
                />
              ) : (
                <Image
                  key={project.slug}
                  src={preview.src}
                  alt=""
                  fill
                  sizes="360px"
                  unoptimized={preview.type === "drawing"}
                  className={layer}
                />
              );
            })}
          </div>
          <div className="mt-3 flex justify-between gap-4 text-[13px]">
            <span>{current.title}</span>
            <span className={noteClass}>{current.year}</span>
          </div>
        </aside>
      )}
    </section>
  );
}
