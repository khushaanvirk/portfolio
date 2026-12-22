import Image from "next/image";
import Link from "next/link";
import { labelRowClass } from "@/components/home/Rows";
import { books, coverUrl } from "@/content/books";
import { colorFade } from "@/lib/styles";

// The authors' surnames stand in for the titles, which are a click away.
const authors = [...new Set(books.map((book) => book.author.split(" ").at(-1)))];

/**
 * One line in Extras. On a wide window, hovering it fades the covers in to
 * the right of the column, where the project preview sits further up. It is
 * pure CSS (group-hover), and Tailwind only applies hover on devices that can
 * hover, so a tap on a phone goes straight to the page.
 */
export default function BookshelfRow() {
  return (
    <div className="group relative">
      <Link href="/bookshelf" data-label-row className={labelRowClass}>
        <span className="text-secondary">Bookshelf</span>
        <span className={`group-hover:text-white ${colorFade}`}>
          {authors.join(", ")}
        </span>
      </Link>
      <div
        aria-hidden
        className="pointer-events-none absolute left-[calc(100%+48px)] top-[5px] hidden w-[360px] grid-cols-4 items-end gap-3 opacity-0 transition-opacity duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 min-[1200px]:grid"
      >
        {books.map((book) => (
          // Each cover keeps its own shape, so none is cropped; they line up
          // along the bottom like books on a shelf.
          <Image
            key={book.isbn}
            src={coverUrl(book)}
            alt=""
            width={162}
            height={243}
            sizes="81px"
            className="h-auto w-full rounded-[6px] border border-border bg-surface"
          />
        ))}
      </div>
    </div>
  );
}
