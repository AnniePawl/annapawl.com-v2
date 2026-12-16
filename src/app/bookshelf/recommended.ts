//  Books readers recommended. Add new ones to the top.
//  No name? Leave out `from` and it says "Recommended by a reader".

export interface RecommendedBook {
  title: string;
  author: string;
  /** First name only. */
  from?: string;
}

//  Set to false to hide the list, button and form.
export const SHOW_RECOMMENDATIONS = true;

export const recommended: RecommendedBook[] = [
  { title: "Sapiens", author: "Yuval Noah Harari", from: "Joey" },
  { title: "The Wizard of Lies", author: "Diana B. Henriques", from: "Nancy" },
];
