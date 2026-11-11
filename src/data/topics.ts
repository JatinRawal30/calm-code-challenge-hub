/** Practice topics shown as homepage cards; `tag` matches a problem tag in the catalogue. */
export interface Topic {
  slug: string;
  title: string;
  tag: string;
}

export const topics: Topic[] = [
  { slug: "graphs", title: "Graphs", tag: "graphs" },
  { slug: "trees", title: "Trees", tag: "trees" },
  { slug: "binary-search", title: "Binary Search", tag: "searching" },
  { slug: "dynamic-programming", title: "Dynamic Programming", tag: "dynamic programming" },
  { slug: "linked-list", title: "Linked List", tag: "linked list" },
  { slug: "heap", title: "Heap", tag: "heap" },
  { slug: "backtracking", title: "Backtracking", tag: "backtracking" },
  { slug: "arrays", title: "Arrays", tag: "arrays" },
  { slug: "strings", title: "Strings", tag: "strings" },
  { slug: "stack", title: "Stack", tag: "stack" },
  { slug: "two-pointers", title: "Two Pointers", tag: "two pointers" },
];

export function findTopic(slug: string | undefined): Topic | undefined {
  return slug ? topics.find((t) => t.slug === slug) : undefined;
}
