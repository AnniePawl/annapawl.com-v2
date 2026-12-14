"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import BookTile, { type ShelfEntry } from "./BookTile";
import { tagTone } from "./tagTones";

export interface YearSection {
  year: number;
  books: ShelfEntry[];
}

export interface TagCount {
  name: string;
  count: number;
}

interface BookshelfBrowserProps {
  sections: YearSection[];
  tags: TagCount[];
}

export default function BookshelfBrowser({ sections, tags }: BookshelfBrowserProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const browserRef = useRef<HTMLDivElement>(null);

  // Changing the filter animates the books into their new spots with a
  // view transition: each tile is captured before and after, and the
  // browser glides it from one place to the other (see books.css).
  const changeFilter = (next: string | null) => {
    if (next === selected) return;

    const update = () => {
      flushSync(() => setSelected(next));
      // Jump back to the first book if you've scrolled past it.
      const browser = browserRef.current;
      const top = browser?.getBoundingClientRect().top ?? 0;
      if (top < 0) window.scrollTo({ top: window.scrollY + top, behavior: "instant" });
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      update();
      return;
    }

    // Books that arrive grow in one after another, in shelf order, so
    // a big change (like Show all) fills in gradually instead of all at
    // once. Each delay targets that book's snapshot by name.
    const arriving = sections
      .flatMap((section) => section.books)
      .filter((entry) => !next || entry.lookup.tags?.includes(next))
      .map((entry) => bookName(entry));
    const style = document.createElement("style");
    style.textContent = arriving
      .map(
        (name, i) =>
          `::view-transition-new(${name}):only-child { animation-delay: ${Math.min(120 + i * 35, 700)}ms; }`,
      )
      .join("\n");
    document.head.append(style);

    const transition = document.startViewTransition(update);
    transition.finished.finally(() => style.remove());
  };

  const total = sections.reduce((sum, section) => sum + section.books.length, 0);
  const visible = sections
    .map((section) => ({
      year: section.year,
      yearTotal: section.books.length,
      books: selected
        ? section.books.filter((entry) => entry.lookup.tags?.includes(selected))
        : section.books,
    }))
    .filter((section) => section.books.length > 0);

  const [first, ...rest] = visible;

  const toggle = (tag: string) => changeFilter(selected === tag ? null : tag);

  const countLabel = (books: number, yearTotal: number) => {
    const noun = (n: number) => (n === 1 ? "book" : "books");
    return selected
      ? `${selected} · ${books} of ${yearTotal} ${noun(yearTotal)}`
      : `${books} ${noun(books)}`;
  };

  return (
    <div ref={browserRef} className="bookshelf-browser" data-filtered={selected ? "true" : undefined}>
      <div className="bookshelf-rail-label">
        <span className="type-note-label">Filter by tag</span>
        {selected ? (
          <button
            type="button"
            className="bookshelf-text-button focus-ring"
            onClick={() => changeFilter(null)}
          >
            Show all
          </button>
        ) : null}
      </div>

      {first ? (
        <YearHeading year={first.year} meta={countLabel(first.books.length, first.yearTotal)} />
      ) : null}

      <nav className="bookshelf-rail" aria-label="Filter books by tag">
        <button
          type="button"
          className="bookshelf-rail-all focus-ring"
          aria-pressed={!selected}
          onClick={() => changeFilter(null)}
        >
          <span className="bookshelf-rail-name">All</span>
          <span className="bookshelf-rail-count">{total}</span>
        </button>
        {tags.map(({ name, count }) => (
          <button
            key={name}
            type="button"
            className="bookshelf-rail-tag focus-ring"
            aria-pressed={selected === name}
            style={{ "--tag-tone": tagTone(name) } as CSSProperties}
            onClick={() => toggle(name)}
          >
            <span className="bookshelf-rail-mark" aria-hidden="true" />
            <span className="bookshelf-rail-name">{name}</span>
            <span className="bookshelf-rail-count">{count}</span>
          </button>
        ))}
      </nav>

      <div className="bookshelf-main">
        {first ? <BookGrid books={first.books} /> : null}
        {rest.map((section) => (
          <section key={section.year} className="bookshelf-year">
            <YearHeading
              year={section.year}
              meta={countLabel(section.books.length, section.yearTotal)}
            />
            <BookGrid books={section.books} />
          </section>
        ))}
      </div>
    </div>
  );
}

function YearHeading({ year, meta }: { year: number; meta: string }) {
  return (
    <div className="bookshelf-year-heading">
      <h2 className="bookshelf-year-title">
        {year}
        <span aria-hidden="true" />
      </h2>
      <span className="bookshelf-year-meta">{meta}</span>
    </div>
  );
}

/** A unique view-transition-name for each book, so the browser can
    follow it from one spot to the next. */
function bookName({ lookup }: ShelfEntry) {
  const slug = `${lookup.title}-${lookup.author ?? ""}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `book-${slug}`;
}

function BookGrid({ books }: { books: ShelfEntry[] }) {
  return (
    <div className="bookshelf-grid">
      {books.map((entry) => (
        <div
          key={`${entry.lookup.title}-${entry.lookup.author ?? ""}`}
          className="bookshelf-grid-item"
          style={{ viewTransitionName: bookName(entry) }}
        >
          <BookTile lookup={entry.lookup} info={entry.info} />
        </div>
      ))}
    </div>
  );
}
