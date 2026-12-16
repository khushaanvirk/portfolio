// The Bookshelf row in Extras and the /bookshelf page. Covers come from Open
// Library by ISBN. A quote must be word for word from the book. Leave `quote`
// out until one has been picked, and the book shows without one.

export interface Book {
  title: string;
  author: string;
  isbn: string;
  /** A cover in public/books/, when Open Library has the wrong art. */
  cover?: string;
  quote?: string;
}

export const books: Book[] = [
  {
    title: "Psycho-Cybernetics",
    author: "Maxwell Maltz",
    // The Updated and Expanded edition from Profile Books, with Matt Furey's
    // commentary: white top, orange and black faces along the bottom.
    isbn: "9781800812925",
    cover: "/books/psycho-cybernetics.jpg",
    quote: "Do your worrying before you place your bet, not after the wheel starts turning.",
  },
  {
    title: "The Will of the Many",
    author: "James Islington",
    isbn: "9781982141172",
    quote:
      "Nervousness means there's a fear to be faced ahead, Diago. The man who is never nervous, never does anything hard.",
  },
  {
    title: "The Strength of the Few",
    author: "James Islington",
    isbn: "9781982141233",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    isbn: "9780812968255",
  },
];

export function coverUrl(book: Book) {
  return book.cover ?? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
}
