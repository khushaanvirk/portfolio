"use client";

import { useState } from "react";
import {
  joinSkills,
  midOnly,
  noteClass,
  pipeClass,
  rowClass,
  wideOnly,
  type PhoneLayout,
} from "@/components/home/Rows";
import { linkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** EXPERIMENT: a homepage row that keeps to one line on a phone. */
export function PhoneRow({
  layout,
  name,
  detail,
  note,
  skills,
  href,
  external = false,
}: {
  layout: PhoneLayout;
  name: string;
  detail: string;
  note: string;
  skills: readonly string[];
  href?: string;
  external?: boolean;
}) {
  const [open, setOpen] = useState(false);
  // A job keeps its role on a phone; a project drops its description.
  const job = !href;

  if (layout !== "open") {
    return (
      <div className={cn(rowClass, "relative")}>
        <span>
          <span className="font-medium">{name}</span>
          <span className="ml-2.5 text-secondary">{detail}</span>
          {skills.length > 0 && (
            <>
              <span aria-hidden className={cn(pipeClass, "max-md:hidden")}>
                |
              </span>
              <span className={cn("text-muted", wideOnly)}>
                {joinSkills(skills)}
              </span>
            </>
          )}
        </span>
        <span className={noteClass}>{note}</span>
      </div>
    );
  }

  const more = !job || skills.length > 0;
  return (
    <div className="border-t border-border">
      <button
        type="button"
        aria-expanded={more ? open : undefined}
        disabled={!more}
        onClick={() => setOpen(!open)}
        className={cn(
          rowClass,
          "w-full border-t-0 text-left",
          "grid-cols-[minmax(0,1fr)_auto_10px] gap-3"
        )}
      >
        <span>
          <span className="font-medium">{name}</span>
          <span className={cn("ml-2.5 text-secondary", !job && midOnly)}>
            {detail}
          </span>
        </span>
        <span className={noteClass}>{note}</span>
        <span aria-hidden className="text-center text-[13px] text-muted">
          {more ? (open ? "–" : "+") : ""}
        </span>
      </button>
      {open && (
        <div className="animate-[enter_200ms_cubic-bezier(0.23,1,0.32,1)_both] pb-3.5 text-[14px]">
          {!job && <p className="text-secondary">{detail}</p>}
          <p className="text-muted">{joinSkills(skills)}</p>
          {href && (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={cn("mt-1 inline-flex min-h-11 items-center", linkClass)}
            >
              {external ? "Visit site" : "View project"}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
