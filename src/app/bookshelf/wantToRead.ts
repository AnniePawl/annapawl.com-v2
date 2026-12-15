//  Books I want to read, newest first: add new ones to the top.
//  PLACEHOLDER: this is the sample list from the design mockup. Swap in
//  your real list. Tags use the same names (and colors) as the read shelf.

export interface WantToReadBook {
  title: string;
  author: string;
  tags: string[];
}

const NF = "Nonfiction";
const R = "Religion";

export const wantToRead: WantToReadBook[] = [
  { title: "Night", author: "Elie Wiesel", tags: [NF, R] },
  { title: "No God but God", author: "Reza Aslan", tags: [NF, R] },
  { title: "The Art of Biblical Narrative", author: "Robert Alter", tags: [NF, R] },
  { title: "God Is Not Great", author: "Christopher Hitchens", tags: [NF, R] },
  { title: "The God Delusion", author: "Richard Dawkins", tags: [NF, R] },
  { title: "The Remains of the Day", author: "Kazuo Ishiguro", tags: ["Literary Fiction"] },
  { title: "Never Let Me Go", author: "Kazuo Ishiguro", tags: ["Science Fiction", "Literary Fiction"] },
  { title: "Pachinko", author: "Min Jin Lee", tags: ["Historical Fiction"] },
  { title: "The Overstory", author: "Richard Powers", tags: ["Literary Fiction"] },
  { title: "Station Eleven", author: "Emily St. John Mandel", tags: ["Dystopian", "Survival"] },
  { title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", tags: ["Science Fiction", "LGBTQ+"] },
  { title: "A Little Life", author: "Hanya Yanagihara", tags: ["Literary Fiction", "LGBTQ+"] },
  { title: "The Road", author: "Cormac McCarthy", tags: ["Dystopian", "Survival"] },
  { title: "Blood Meridian", author: "Cormac McCarthy", tags: ["Literary Fiction"] },
  { title: "The Name of the Wind", author: "Patrick Rothfuss", tags: ["Fantasy", "Adventure"] },
  { title: "Circe", author: "Madeline Miller", tags: ["Fantasy"] },
  { title: "The Song of Achilles", author: "Madeline Miller", tags: ["Fantasy", "LGBTQ+"] },
  { title: "Sapiens", author: "Yuval Noah Harari", tags: [NF, "Popular Science"] },
  { title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", tags: [NF, "Popular Science"] },
  { title: "Educated", author: "Tara Westover", tags: [NF] },
  { title: "Killers of the Flower Moon", author: "David Grann", tags: [NF] },
  { title: "The Martian", author: "Andy Weir", tags: ["Science Fiction", "Survival"] },
  { title: "Dune", author: "Frank Herbert", tags: ["Science Fiction", "Adventure"] },
  { title: "Giovanni's Room", author: "James Baldwin", tags: ["Literary Fiction", "LGBTQ+"] },
  { title: "Lincoln in the Bardo", author: "George Saunders", tags: ["Historical Fiction"] },
  { title: "Tenth of December", author: "George Saunders", tags: ["Short Stories"] },
  { title: "The Handmaid's Tale", author: "Margaret Atwood", tags: ["Dystopian"] },
  { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", tags: [NF, "Popular Science"] },
  { title: "Shōgun", author: "James Clavell", tags: ["Historical Fiction", "Adventure"] },
  { title: "The Wager", author: "David Grann", tags: [NF, "Adventure", "Survival"] },
];
