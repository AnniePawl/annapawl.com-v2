import type { BookLookup } from "../../lib/googleBooks";

//  Reading list grouped by year. Google Books can usually find book from title + author but sometimes isbn needed.
// Years render newest-first (src/app/books/page.tsx sorts
// the keys). Just add new year object when needed

export const booksByYear: Record<number, BookLookup[]> = {
  2026: [

    { title: "Open Throat", volumeId: "SZyDEAAAQBAJ", author: "Henry Hoke", tags: ["Literary Fiction", "LGBTQ+", "Book Club"], firstPublished: 2023 },
    { title: "Martyr!", volumeId: "uRC7EAAAQBAJ", author: "Kaveh Akbar", tags: ["Literary Fiction", "LGBTQ+", "Book Club"], firstPublished: 2024 },
    { title: "Betty", author: "Tiffany McDaniel", volumeId: "hOO3DwAAQBAJ", tags: ["Historical Fiction", "Favorites", "Made Me Cry", "Book Club"], firstPublished: 2020 },
    { title: "Klara and the Sun", author: "Kazuo Ishiguro", volumeId: "S7jrDwAAQBAJ", tags: ["Science Fiction", "Literary Fiction"], firstPublished: 2021 },
    { title: "Piranesi", volumeId: "MUMIEAAAQBAJ", author: "Susanna Clarke", tags: ["Fantasy", "Literary Fiction", "Favorites", "Book Club"], firstPublished: 2020 },
    { title: "Ready Player One", author: "Ernest Cline", tags: ["Science Fiction", "Dystopian", "Adventure"], firstPublished: 2011 },
    { title: "Endurance", author: "Alfred Lansing", volumeId: "WOEZAwAAQBAJ", tags: ["Nonfiction", "Adventure", "Survival"], firstPublished: 1959 },
    {
      title: "The Tipping Point",
      author: "Malcolm Gladwell",
      volumeId: "yBDBEGBIUmgC",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/yBDBEGBIUmgC?fife=w480-h690",
      tags: ["Nonfiction", "Popular Science"], firstPublished: 2000,
    },
    { title: "The Lost City of Z", author: "David Grann", volumeId: "QPih33JBeMwC", tags: ["Nonfiction", "Adventure", "Survival"], firstPublished: 2009 },

    { title: "The Man Who Mistook His Wife for a Hat", author: "Oliver Sacks", volumeId: "CuwmEAAAQBAJ", tags: ["Nonfiction", "Popular Science", "Short Stories"], firstPublished: 1985 },
    { title: "River Out of Eden", author: "Richard Dawkins", volumeId: "DxmKvnPyBSoC", tags: ["Nonfiction", "Popular Science"], firstPublished: 1995 },

    {
      title: "Blindness",
      author: "José Saramago",
      volumeId: "WT1nA87biBoC",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/WT1nA87biBoC?fife=w240-h345",
      tags: ["Literary Fiction", "Dystopian", "Survival", "Book Club"], firstPublished: 1995,
    },
    { title: "The Great Believers", author: "Rebecca Makkai", tags: ["Historical Fiction", "LGBTQ+", "Made Me Cry", "Favorites"], firstPublished: 2018 },
    {
      title: "The Sunset Limited",
      author: "Cormac McCarthy",
      // Original 2006 Vintage cover (black, two suns), via Goodreads
      coverUrl:
        "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1328380558i/12496.jpg",
      tags: ["Literary Fiction", "Religion"], firstPublished: 2006,
    },
    {
      title: "Into Thin Air",
      author: "Jon Krakauer",
      volumeId: "gt7EQgH8-b4C",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/gt7EQgH8-b4C?fife=w480-h690",
      tags: ["Nonfiction", "Adventure", "Survival"], firstPublished: 1997,
    },


    { title: "The Computer and the Brain", author: "John von Neumann", volumeId: "hvPAUX0glAYC", tags: ["Nonfiction", "Popular Science"], firstPublished: 1958 },
    { title: "What a Plant Knows", author: "Daniel Chamovitz", volumeId: "8zBMeQvoxt8C", tags: ["Nonfiction", "Popular Science"], firstPublished: 2012 },
    
  

    {
      title: "Project Hail Mary",
      author: "Andy Weir",
      volumeId: "nxyOEAAAQBAJ",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/nxyOEAAAQBAJ?fife=w480-h690",
      tags: ["Science Fiction", "Adventure", "Survival"], firstPublished: 2021,
    },
    { title: "Into the Wild", author: "Jon Krakauer", tags: ["Nonfiction", "Adventure", "Survival"], firstPublished: 1996 },

    {
      title: "Interpreter of Maladies",
      author: "Jhumpa Lahiri",
      volumeId: "77zjnZnigdsC",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/77zjnZnigdsC?fife=w480-h690",
      tags: ["Short Stories", "Literary Fiction"], firstPublished: 1999,
    },



  {
      title: "Offshore",
      author: "Penelope Fitzgerald",
      volumeId: "-m0ko_6rZcAC",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/-m0ko_6rZcAC?fife=w480-h690",
      tags: ["Literary Fiction"], firstPublished: 1979,
    },
    { title: "The Fifth Season", author: "N. K. Jemisin", volumeId: "J0tIAgAAQBAJ", tags: ["Fantasy", "Dystopian", "LGBTQ+", "Favorites"], firstPublished: 2015 },
    { title: "The Obelisk Gate", author: "N. K. Jemisin", volumeId: "2PQlCwAAQBAJ", tags: ["Fantasy", "Dystopian", "LGBTQ+"], firstPublished: 2016 },
    { title: "The Stone Sky", author: "N. K. Jemisin", volumeId: "cmWnDQAAQBAJ", tags: ["Fantasy", "Dystopian", "LGBTQ+"], firstPublished: 2017 },
    { title: "Fourth Wing", author: "Rebecca Yarros", volumeId: "E-OLEAAAQBAJ", tags: ["Fantasy", "Romance", "Adventure"], firstPublished: 2023 },
    { title: "Iron Flame", author: "Rebecca Yarros", volumeId: "xIS9EAAAQBAJ", tags: ["Fantasy", "Romance", "Adventure"], firstPublished: 2023 },
    {
      title: "Onyx Storm",
      author: "Rebecca Yarros",
      volumeId: "cYwdEQAAQBAJ",
      coverUrl:
        "https://play.google.com/books/content/images/frontcover/cYwdEQAAQBAJ?fife=w480-h690",
      tags: ["Fantasy", "Romance", "Adventure", "Audiobooks"], firstPublished: 2025,
    },
    { title: "Perfection", author: "Vincenzo Latronico", volumeId: "x6YyEQAAQBAJ", tags: ["Literary Fiction"], firstPublished: 2022 },
  ],
};



// Series I've read all the way through. Add one when I finish the last book.
export const finishedSeries: { name: string; author: string; books: number; tone: string }[] = [
  { name: "The Broken Earth", author: "N. K. Jemisin", books: 3, tone: "cherry-soft" },
];

// Genre: Literary Fiction, Historical Fiction, Science Fiction, Fantasy, Romance, Nonfiction, Popular Science, Short Stories
// Theme: Dystopian, Adventure, Survival, LGBTQ+, Religion
// Personal: Favorites, Audiobooks, Made Me Cry, Book Club
