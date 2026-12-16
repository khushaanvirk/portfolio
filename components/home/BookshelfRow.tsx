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
      <Link href="/bookshelf" className={labelRowClass}>
        <span className="text-secondary">Bookshelf</span>
        <span className={`group-hover:text-white ${colorFade}`}>
          {authors.join(", ")}
        </span>
      </Link>
      <div
        aria-hidden
        className="pointer-events-none absolute left-[calc(100%+48px)] top-[5px] hidden w-[360px] grid-cols-4 gap-3 opacity-0 transition-opacity duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 min-[1200px]:grid"
      >
        {books.map((book) => (
          <div
            key={book.isbn}
            className="relative aspect-[2/3] overflow-hidden rounded-[6px] border border-border bg-surface"
          >
            <Image src={coverUrl(book)} alt="" fill sizes="81px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
