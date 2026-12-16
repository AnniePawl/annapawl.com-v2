"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Button from "../../components/ui/Button";
import Drawer from "../../components/ui/Drawer";
import { FieldError, FieldHint, FieldLabel, FormField } from "../../components/ui/FormField";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";

const EMPTY = { book: "", why: "", name: "" };

/** "What should I read next?" at the end of both shelves, and
 *  the drawer with the form it opens. */
export default function RecommendBook({
  onShowWant,
}: {
  /** Opens the Want to read shelf. Leave it out when that shelf is already
   *  showing, and "Want to read" is plain text. */
  onShowWant?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(EMPTY);
  const [missingBook, setMissingBook] = useState(false);
  const [sent, setSent] = useState(false);
  const bookRef = useRef<HTMLInputElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);

  // The form is gone once it's sent, so move focus to the thank you. That
  // also makes screen readers read it out.
  useEffect(() => {
    if (sent) thanksRef.current?.focus();
  }, [sent]);

  const update = (field: keyof typeof EMPTY, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "book") setMissingBook(false);
  };

  const reset = () => {
    setValues(EMPTY);
    setMissingBook(false);
    setSent(false);
  };

  // Closing halfway keeps what was typed; closing after sending starts over.
  const close = () => {
    setOpen(false);
    if (sent) reset();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.book.trim()) {
      setMissingBook(true);
      bookRef.current?.focus();
      return;
    }
    // TODO: email the recommendation. For now this only shows the thank you;
    // nothing is sent (see SHOW_RECOMMENDATIONS in recommended.ts).
    setSent(true);
  };

  return (
    <section className="bookshelf-recommend" aria-labelledby="recommend-heading">
      <div>
        <h2 className="bookshelf-recommend-title" id="recommend-heading">
          What should I read next?
        </h2>
        <p className="bookshelf-recommend-text">
          Recommend a book you love! I’d love to add it to my{" "}
          {onShowWant ? (
            <button
              type="button"
              className="bookshelf-recommend-link focus-ring"
              onClick={onShowWant}
            >
              Want to read
            </button>
          ) : (
            "Want to read"
          )}{" "}
          list.
        </p>
      </div>
      <Button tone="blue-bold" onClick={() => setOpen(true)}>
        Recommend a book
      </Button>

      <Drawer
        open={open}
        onClose={close}
        eyebrow="Reader recommendations"
        title={sent ? "Thanks for the rec!" : "Recommend a book"}
        tone="blue"
        className="bookshelf-recommend-drawer"
      >
        {sent ? (
          <div className="bookshelf-recommend-thanks" ref={thanksRef} tabIndex={-1}>
            <p className="bookshelf-recommend-intro">
              I read every suggestion. Getting through the pile is another story.
            </p>
            <p className="bookshelf-recommend-sent">{values.book}</p>
            <Button variant="quiet" onClick={reset}>
              Recommend another
            </Button>
          </div>
        ) : (
          <>
            <p className="bookshelf-recommend-intro">
              I’d love to hear about a book you can’t stop recommending.
            </p>
            <form className="bookshelf-recommend-form" onSubmit={handleSubmit} noValidate>
              <FormField>
                <FieldLabel htmlFor="recommend-book">Your favorite book</FieldLabel>
                <Input
                  ref={bookRef}
                  id="recommend-book"
                  name="book"
                  autoComplete="off"
                  placeholder="Title, and author if you know it"
                  required
                  error={missingBook}
                  aria-describedby={missingBook ? "recommend-book-error" : undefined}
                  value={values.book}
                  onChange={(event) => update("book", event.target.value)}
                />
                {missingBook ? (
                  <FieldError id="recommend-book-error">I need a title to go on.</FieldError>
                ) : null}
              </FormField>

              <FormField>
                <FieldLabel htmlFor="recommend-why">What did you love about it?</FieldLabel>
                <Textarea
                  id="recommend-why"
                  name="why"
                  placeholder="Optional. No spoilers!"
                  value={values.why}
                  onChange={(event) => update("why", event.target.value)}
                />
              </FormField>

              <FormField>
                <FieldLabel htmlFor="recommend-name">Your name</FieldLabel>
                <Input
                  id="recommend-name"
                  name="name"
                  autoComplete="given-name"
                  placeholder="Optional"
                  aria-describedby="recommend-name-hint"
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                <FieldHint id="recommend-name-hint">
                  I’ll share your first name next to your recommendation on my bookshelf. Leave it
                  blank to stay anonymous.
                </FieldHint>
              </FormField>

              <div>
                <Button type="submit">Send it over</Button>
              </div>
            </form>
          </>
        )}
      </Drawer>
    </section>
  );
}
