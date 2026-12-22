import Link from "next/link";
import type { ReactNode } from "react";
import { linkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Shared by every hairline-separated line on the site. */
export const rowClass =
  "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t border-border py-[11px]";

/** A row with a fixed-width grey label on the left (Extras, project specs). */
export const labelRowClass =
  "grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-4 border-t border-border py-[11px]";

/**
 * The same row in Extras. A phone gets a narrower label, and 13px text below
 * 375px, so every value stays on one line.
 */
export const extraRowClass = cn(
  labelRowClass,
  "max-sm:gap-2.5 max-[375px]:grid-cols-[64px_minmax(0,1fr)] max-[375px]:text-[13px] min-[375px]:max-sm:grid-cols-[72px_minmax(0,1fr)]"
);

export const noteClass = "font-mono text-[12.5px] text-muted";

/** The "|" between a row's description and its skills. */
export const pipeClass = "mx-2 text-dim";

/**
 * Skills, and the "|" before them, need 768px to share a line with the
 * description. Narrower than that they are only read out by a screen reader.
 */
export const skillsClass = "max-md:sr-only";

export function joinSkills(skills: readonly string[]) {
  return skills.join(" · ");
}

/** A titled block on the homepage: Work, Projects, Extras. */
export function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mt-[52px]", className)}>
      <h2 className="mb-2 text-[13px] text-muted">{title}</h2>
      {children}
    </section>
  );
}

/**
 * One line: a name, a short description, then "| skills" when there are any,
 * and a note on the right such as a year. On a phone it is a `PhoneRow`.
 */
export function Row({
  name,
  detail,
  note,
  skills = [],
}: {
  name: string;
  detail: string;
  note: string;
  skills?: readonly string[];
}) {
  return (
    <>
      <PhoneRow name={name} role={detail} note={note} skills={skills} />
      <div className={cn(rowClass, "relative max-sm:hidden")}>
        <span>
          <span className="font-medium">{name}</span>
          <span className="ml-2.5 text-secondary">{detail}</span>
          {skills.length > 0 && (
            <>
              <span aria-hidden className={cn(pipeClass, skillsClass)}>
                |
              </span>
              <span className={cn("text-muted", skillsClass)}>
                {joinSkills(skills)}
              </span>
            </>
          )}
        </span>
        <span className={noteClass}>{note}</span>
      </div>
    </>
  );
}

/**
 * A Work or Projects row below 640px: one line, and a tap opens the rest under
 * it. It is a plain <details>, so it needs no JavaScript and a screen reader
 * says whether it is open. The chevron is the only sign that a row opens; a
 * row with nothing more to show has none.
 */
export function PhoneRow({
  name,
  role,
  line,
  skill,
  note,
  skills,
  href,
}: {
  name: string;
  /** Stays on the closed row, next to the name. */
  role?: string;
  /** Only shown once the row is open. */
  line?: string;
  /**
   * Stands in for the note while the row is closed. Once it is open all the
   * skills are listed, so the note comes back. Below 360px it doesn't fit.
   */
  skill?: string;
  note: string;
  skills: readonly string[];
  href?: string;
}) {
  const closed = (
    <>
      <span>
        <span className="font-medium">{name}</span>
        {role && (
          <span className="ml-2.5 text-secondary max-[360px]:ml-2 max-[360px]:text-[13px]">
            {role}
          </span>
        )}
      </span>
      {skill && (
        <span className="text-[13px] text-muted max-[360px]:hidden group-open:hidden group-data-[m=year]/p:hidden">
          {skill}
        </span>
      )}
      <span
        className={cn(noteClass, skill && "min-[360px]:hidden group-open:inline group-data-[m=year]/p:inline")}
      >
        {note}
      </span>
    </>
  );
  const grid = cn(rowClass, "grid-cols-[minmax(0,1fr)_auto_12px] gap-x-3 max-[360px]:gap-x-2.5");

  if (skills.length === 0 && !line) {
    return <div className={cn(grid, "sm:hidden")}>{closed}</div>;
  }

  const external = href?.startsWith("http");
  return (
    <details className="group sm:hidden">
      <summary
        className={cn(
          grid,
          "cursor-pointer list-none [&::-webkit-details-marker]:hidden"
        )}
      >
        {closed}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className="h-3 w-3 self-center fill-none stroke-secondary stroke-[1.5] transition-transform duration-200 ease-out [stroke-linecap:round] [stroke-linejoin:round] group-open:rotate-180"
        >
          <path d="M2 4.25 6 8.25l4-4" />
        </svg>
      </summary>
      <div className="animate-open pb-3.5 text-[14px]">
        {line && <p className="text-secondary">{line}</p>}
        <p className="text-muted">{joinSkills(skills)}</p>
        {href &&
          (external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("inline-flex min-h-11 items-center", linkClass)}
            >
              Visit site ↗
            </a>
          ) : (
            <Link
              href={href}
              className={cn("inline-flex min-h-11 items-center", linkClass)}
            >
              View project
            </Link>
          ))}
      </div>
    </details>
  );
}

/** A line in Extras: a fixed-width grey label, then its value. */
export function LabelRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={extraRowClass}>
      <span className="text-secondary">{label}</span>
      <span>{children}</span>
    </div>
  );
}
