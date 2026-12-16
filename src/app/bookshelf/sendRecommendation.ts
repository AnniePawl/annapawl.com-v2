"use server";

//  Emails me each recommendation through Resend. Runs on the server, so the
//  key never reaches the browser.
//  Needs RESEND_API_KEY and RECOMMEND_TO_EMAIL (.env.local, and the host).
//  RECOMMEND_FROM_EMAIL is optional, once my domain is verified in Resend.

export interface Recommendation {
  book: string;
  why: string;
  name: string;
  /** Spam trap: people can't see this field, but bots fill it in. */
  website: string;
}

export interface SendResult {
  ok: boolean;
}

// Checked here too, because bots can skip the form.
const LIMITS = { book: 200, why: 2000, name: 60 };

/** Trims and shortens text. Line breaks are only kept if multiline. */
function clean(value: unknown, limit: number, multiline = false) {
  if (typeof value !== "string") return "";
  const text = multiline ? value : value.replace(/\s+/g, " ");
  return text.trim().slice(0, limit);
}

export async function sendRecommendation(input: Recommendation): Promise<SendResult> {
  const book = clean(input?.book, LIMITS.book);
  const why = clean(input?.why, LIMITS.why, true);
  const name = clean(input?.name, LIMITS.name);

  // Caught a bot. Say it worked, so it doesn't try again.
  if (clean(input?.website, 1)) return { ok: true };
  if (!book) return { ok: false };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.RECOMMEND_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Recommendation not sent: RESEND_API_KEY or RECOMMEND_TO_EMAIL is missing.");
    return { ok: false };
  }

  // A line to paste into recommended.ts. JSON.stringify escapes any quotes.
  const firstName = name.split(" ")[0];
  const line = `{ title: ${JSON.stringify(book)}, author: ""${
    firstName ? `, from: ${JSON.stringify(firstName)}` : ""
  } },`;

  const text = [
    `Book: ${book}`,
    `From: ${name || "Anonymous"}`,
    "",
    "What they loved about it:",
    why || "(left blank)",
    "",
    "To add it, paste this at the top of the list in recommended.ts",
    "and sort out the title and author:",
    line,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RECOMMEND_FROM_EMAIL || "Bookshelf <onboarding@resend.dev>",
        to: [to],
        subject: `Book rec: ${book}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Recommendation not sent: Resend answered ${response.status}.`, await response.text());
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Recommendation not sent: couldn't reach Resend.", error);
    return { ok: false };
  }
}
