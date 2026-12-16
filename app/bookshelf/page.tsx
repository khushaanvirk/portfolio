import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { books, coverUrl } from "@/content/books";
import { enter, quietLinkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bookshelf · Khushaan Virk",
};

export default function BookshelfPage() {
  return (
    <main className="mx-auto w-full max-w-[808px] px-6 pb-24 pt-14">
      <Link href="/" className={cn(quietLinkClass, "print:hidden")}>
        Back
      </Link>

      <h1
        className={cn(
          "mt-8 text-[28px] font-medium leading-tight tracking-[-0.02em]",
          enter[0]
        )}
      >
        Bookshelf
      </h1>

      <ul className="mt-10 border-b border-border">
        {books.map((book, i) => (
          <li
            key={book.isbn}
            className={cn(
              "grid grid-cols-[80px_minmax(0,1fr)] gap-6 border-t border-border py-6",
              enter[Math.min(i + 1, enter.length - 1)]
            )}
          >
            {/* The cover keeps its own shape, so nothing is cropped. */}
            <Image
              src={coverUrl(book)}
              alt={`${book.title} cover`}
              width={160}
              height={240}
              sizes="80px"
              className="h-auto w-full rounded-[6px] border border-border bg-surface"
            />
            <div>
              <p className="font-medium">{book.title}</p>
              <p className="text-secondary">{book.author}</p>
              {book.quote && (
                <blockquote className="mt-4 max-w-[560px] text-body">
                  &ldquo;{book.quote}&rdquo;
                </blockquote>
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
