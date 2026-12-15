"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import BookTile, { type ShelfEntry } from "./BookTile";
import { tagTone } from "./tagTones";
import type { WantToReadBook } from "./wantToRead";

export interface YearSection {
  year: number;
  books: ShelfEntry[];
}

export interface TagCount {
  name: string;
  count: number;
}

type Shelf = "read" | "want";

interface BookshelfBrowserProps {
  sections: YearSection[];
  tags: TagCount[];
  wantToRead: WantToReadBook[];
  wantTags: TagCount[];
}

export default function BookshelfBrowser({
  sections,
  tags,
  wantToRead,
  wantTags,
}: BookshelfBrowserProps) {
  const [shelf, setShelf] = useState<Shelf>("read");
  const [selected, setSelected] = useState<string | null>(null);
  const browserRef = useRef<HTMLDivElement>(null);

  // Changing the filter animates the books into their new spots with a
  // view transition: each tile is captured before and after, and the
  // browser glides it from one place to the other (see books.css).
  const changeView = (nextShelf: Shelf, next: string | null) => {
    if (nextShelf === shelf && next === selected) return;

    const update = () => {
      flushSync(() => {
        setShelf(nextShelf);
        setSelected(next);
      });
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
    // (The Want to read list has no covers to glide, so it just crossfades.)
    const arriving = (nextShelf === "read" ? sections : [])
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
    // A skipped transition (e.g. the tab is hidden) rejects `ready`; the
    // update still runs, so there's nothing to report.
    transition.ready.catch(() => {});
    transition.finished.finally(() => style.remove());
  };

  const changeFilter = (next: string | null) => changeView(shelf, next);
  // Switching shelves clears the tag filter: the two shelves have different tags.
  const changeShelf = (next: Shelf) => changeView(next, null);

  const onWant = shelf === "want";
  const railTags = onWant ? wantTags : tags;
  const wantVisible = selected
    ? wantToRead.filter((book) => book.tags.includes(selected))
    : wantToRead;

  const readTotal = sections.reduce((sum, section) => sum + section.books.length, 0);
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

  const wantMeta = selected ? (
    `${selected} · ${wantVisible.length} of ${wantToRead.length} books`
  ) : (
    <>
      {wantToRead.length} books
      <span className="bookshelf-want-order"> · recently added first</span>
    </>
  );

  const shelfButtons = (
    [
      ["read", "Read", readTotal],
      ["want", "Want to read", wantToRead.length],
    ] as const
  ).map(([id, label, count]) => (
    <button
      key={id}
      type="button"
      className="bookshelf-rail-shelf focus-ring"
      aria-pressed={shelf === id}
      onClick={() => changeShelf(id)}
    >
      <span className="bookshelf-rail-name">{label}</span>
      <span className="bookshelf-rail-count">{count}</span>
    </button>
  ));

  return (
    <div ref={browserRef} className="bookshelf-browser" data-filtered={selected ? "true" : undefined}>
      {/* One line, level with the year heading. On phones it moves up
          beside the Reading stats button (see books.css). */}
      <div className="bookshelf-rail-label" role="group" aria-label="Shelves">
        {shelfButtons}
      </div>

      {onWant ? (
        <ShelfHeading title="Want to read" meta={wantMeta} />
      ) : first ? (
        <ShelfHeading
          title={first.year}
          meta={countLabel(first.books.length, first.yearTotal)}
        />
      ) : null}

      <nav className="bookshelf-rail" aria-label="Filter books by tag">
        <div className="bookshelf-rail-sublabel">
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

        <button
          type="button"
          className="bookshelf-rail-all focus-ring"
          aria-pressed={!selected}
          onClick={() => changeFilter(null)}
        >
          <span className="bookshelf-rail-name">All</span>
          <span className="bookshelf-rail-count">{onWant ? wantToRead.length : readTotal}</span>
        </button>
        {railTags.map(({ name, count }) => (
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
        {onWant ? <WantList books={wantVisible} /> : null}
        {!onWant && first ? <BookGrid books={first.books} /> : null}
        {(onWant ? [] : rest).map((section) => (
          <section key={section.year} className="bookshelf-year">
            <ShelfHeading
              title={section.year}
              meta={countLabel(section.books.length, section.yearTotal)}
            />
            <BookGrid books={section.books} />
          </section>
        ))}
      </div>
    </div>
  );
}

function ShelfHeading({ title, meta }: { title: string | number; meta: ReactNode }) {
  return (
    <div className="bookshelf-year-heading">
      <h2 className="bookshelf-year-title">
        {title}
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

/** The Want to read shelf: a plain list, no covers, newest first. */
function WantList({ books }: { books: WantToReadBook[] }) {
  return (
    <div className="bookshelf-want">
      <div className="bookshelf-want-head" aria-hidden="true">
        <span>Title</span>
        <span>Author</span>
        <span>Tags</span>
      </div>
      <ol className="bookshelf-want-list">
        {books.map((book) => (
          <li key={`${book.title}-${book.author}`} className="bookshelf-want-row">
            <span className="bookshelf-want-title">{book.title}</span>
            <span className="bookshelf-want-author">{book.author}</span>
            <span className="bookshelf-want-tags">
              {book.tags.map((tag) => (
                <span
                  key={tag}
                  className="bookshelf-want-tag"
                  style={{ "--tag-tone": tagTone(tag) } as CSSProperties}
                >
                  <span className="bookshelf-rail-mark" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
