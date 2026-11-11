import { describe, expect, it } from "vitest";
import { problems, solvedIds } from "@/data/problems";
import { filterProblems, pageCount, pageItems } from "./problems";

describe("problem list", () => {
  it("has 120 problems across 12 pages of 10", () => {
    expect(problems).toHaveLength(120);
    expect(pageCount(problems.length)).toBe(12);
  });

  it("shows pages 1-5, an ellipsis and the last page on page 1", () => {
    expect(pageItems(1, 12)).toEqual([1, 2, 3, 4, 5, "…", 12]);
  });

  it("finds a problem by its number", () => {
    const found = filterProblems(problems, solvedIds, "7", "All", "All");
    expect(found.map((p) => p.title)).toEqual(["Binary Search"]);
  });

  it("filters to solved problems only", () => {
    const found = filterProblems(problems, solvedIds, "", "All", "Solved");
    expect(found.map((p) => p.id)).toEqual([1, 2]);
  });
});
