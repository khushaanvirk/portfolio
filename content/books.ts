// The Bookshelf row in Extras and the /bookshelf page. Covers come from Open
// Library by ISBN. A quote must be word for word from the book. Leave `quote`
// out until one has been picked, and the book shows without one.

export interface Book {
  title: string;
  author: string;
  isbn: string;
  /** Use this cover instead of Open Library's, when theirs is the wrong art. */
  cover?: string;
  quote?: string;
}

export const books: Book[] = [
  {
    title: "Psycho-Cybernetics",
    author: "Maxwell Maltz",
    // The 2015 Updated and Expanded edition, with Matt Furey's commentary.
    isbn: "9780399176135",
    cover: "https://images2.penguinrandomhouse.com/cover/9780399176135",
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
