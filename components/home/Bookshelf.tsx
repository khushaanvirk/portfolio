"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { rowClass } from "@/components/home/Rows";
import { coverUrl, type Book } from "@/content/books";

// Same breakpoint as the project preview: on a wide window the cover and quote
// sit to the right of the column; below it a tap opens them under the row.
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

function Quote({ text, className }: { text: string; className?: string }) {
  return (
    <blockquote className={cn("text-body", className)}>
      &ldquo;{text}&rdquo;
    </blockquote>
  );
}

export default function Bookshelf({ books }: { books: Book[] }) {
  const [hover, setHover] = useState<string | null>(null);
  const [shown, setShown] = useState(books[0].title);
  const [open, setOpen] = useState<string | null>(null);
  const wide = useIsWide();
  const current = books.find((b) => b.title === shown) ?? books[0];

  return (
    <section className="relative mt-[52px]">
      <h2 className="mb-2 text-[13px] text-muted">Bookshelf</h2>

      <div
        onMouseLeave={() => setHover(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHover(null);
        }}
      >
        {books.map((book) => {
          const on = hover === book.title;
          const dim = hover !== null && !on;
          const expanded = !wide && open === book.title;
          const select = () => {
            setHover(book.title);
            setShown(book.title);
          };

          return (
            <div key={book.title}>
              <button
                type="button"
                className={cn(rowClass, "w-full cursor-pointer text-left")}
                aria-expanded={wide ? undefined : expanded}
                onMouseEnter={select}
                onFocus={select}
                onClick={() => setOpen(expanded ? null : book.title)}
              >
                <span>
                  <span
                    className={cn(
                      "font-medium transition-colors duration-200",
                      on ? "text-white" : dim ? "text-muted" : "text-primary"
                    )}
                  >
                    {book.title}
                  </span>
                  <span
                    className={cn(
                      "ml-2.5 transition-colors duration-200",
                      on ? "text-body" : dim ? "text-dim" : "text-secondary"
                    )}
                  >
                    {book.author}
                  </span>
                </span>
                {!wide && (
                  <span aria-hidden className="font-mono text-[12.5px] text-muted">
                    {expanded ? "−" : "+"}
                  </span>
                )}
              </button>

              {expanded && (
                <div className="flex items-start gap-4 pb-4">
                  <div className="relative aspect-[2/3] w-[72px] shrink-0 overflow-hidden rounded-[4px] border border-border bg-surface">
                    <Image
                      src={coverUrl(book)}
                      alt={`Cover of ${book.title}`}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  {book.quote && <Quote text={book.quote} />}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {wide && (
        <aside
          aria-hidden
          className="absolute left-[calc(100%+48px)] top-[29px] w-[360px]"
        >
          <div className="relative aspect-[2/3] w-[160px] overflow-hidden rounded-[6px] border border-border bg-surface">
            {books.map((book) => (
              <Image
                key={book.title}
                src={coverUrl(book)}
                alt=""
                fill
                sizes="160px"
                className={cn(
                  "object-cover transition-opacity duration-300",
                  book.title === shown ? "opacity-100" : "opacity-0"
                )}
              />
            ))}
          </div>
          {current.quote && <Quote text={current.quote} className="mt-4" />}
        </aside>
      )}
    </section>
  );
}
