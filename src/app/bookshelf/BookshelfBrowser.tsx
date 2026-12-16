"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import BookTile, { type ShelfEntry } from "./BookTile";
import RecommendBook from "./RecommendBook";
import { recommended, SHOW_RECOMMENDATIONS } from "./recommended";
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

  // From the link at the end of the Read shelf. The link goes away once the
  // shelf changes, so keyboard focus moves to the shelf's own button first.
  const showWant = () => {
    browserRef.current
      ?.querySelectorAll<HTMLButtonElement>(".bookshelf-rail-shelf")[1]
      ?.focus({ preventScroll: true });
    changeShelf("want");
  };

  const onWant = shelf === "want";
  const railTags = onWant ? wantTags : tags;
  const wantVisible = selected
    ? wantToRead.filter((book) => book.tags.includes(selected))
    : wantToRead;

  const readTotal = sections.reduce((sum, section) => sum + section.books.length, 0);
  const visible = sections
    .map((section) => ({
      year: section.year,
      books: selected
        ? section.books.filter((entry) => entry.lookup.tags?.includes(selected))
        : section.books,
    }))
    .filter((section) => section.books.length > 0);

  const [first, ...rest] = visible;

  const toggle = (tag: string) => changeFilter(selected === tag ? null : tag);

  // "28 books", or "Fantasy · 7 books" while a filter is on.
  const countLabel = (books: number) => {
    const count = `${books} ${books === 1 ? "book" : "books"}`;
    return selected ? `${selected} · ${count}` : count;
  };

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
    <div
      ref={browserRef}
      className="bookshelf-browser"
      data-filtered={selected ? "true" : undefined}
      // The heading blocks take the selected tag's color (see books.css).
      style={selected ? ({ "--heading-tone": tagTone(selected) } as CSSProperties) : undefined}
    >
      {/* One line, level with the year heading. On phones it moves up
          beside the Reading stats button (see books.css). */}
      <div className="bookshelf-rail-label" role="group" aria-label="Shelves">
        {shelfButtons}
      </div>

      {onWant ? (
        <ShelfHeading title="Want to read" meta={countLabel(wantVisible.length)} />
      ) : first ? (
        <ShelfHeading
          title={first.year}
          meta={countLabel(first.books.length)}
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
              meta={countLabel(section.books.length)}
            />
            <BookGrid books={section.books} />
          </section>
        ))}
        {/* Want to read only. These have no tags, so they step aside while a
            filter is on. */}
        {SHOW_RECOMMENDATIONS && onWant && !selected && recommended.length > 0 ? (
          <ReaderRecommendations />
        ) : null}
        {/* Ends both shelves. */}
        {SHOW_RECOMMENDATIONS ? <RecommendBook onShowWant={onWant ? undefined : showWant} /> : null}
      </div>
    </div>
  );
}

function ShelfHeading({ title, meta }: { title: string | number; meta: string }) {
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

/** Books other people told me to read, under my own list. */
function ReaderRecommendations() {
  return (
    <section className="bookshelf-year bookshelf-readers">
      <ShelfHeading
        title="Reader recommendations"
        meta={`${recommended.length} ${recommended.length === 1 ? "book" : "books"}`}
      />
      <ol className="bookshelf-want-list bookshelf-readers-list">
        {recommended.map((book) => (
          <li key={`${book.title}-${book.author}`} className="bookshelf-want-row">
            <span className="bookshelf-want-title">{book.title}</span>
            <span className="bookshelf-want-author">{book.author}</span>
            <span className="bookshelf-want-tags">
              Recommended by {book.from ?? "a reader"}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
