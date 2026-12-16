//  Books readers recommended, newest first: add the ones you like to the top.
//  Leave `from` out if they didn't give a name.

export interface RecommendedBook {
  title: string;
  author: string;
  /** First name of whoever recommended it. */
  from?: string;
}

//  Recommendations can't be sent yet, so this keeps the whole feature (list,
//  button and form) off the live site. It still shows in `npm run dev`.
//  Change it to `true` once the form emails you.
export const SHOW_RECOMMENDATIONS = process.env.NODE_ENV !== "production";

export const recommended: RecommendedBook[] = [
  { title: "Sapiens", author: "Yuval Noah Harari", from: "Joey" },
  { title: "The Wizard of Lies", author: "Diana B. Henriques", from: "Nancy" },
];
