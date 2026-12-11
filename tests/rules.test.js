import { describe, it, expect } from "vitest";
import Rules from "../js/utils/rules.js";

describe("calculateColumnScore", () => {
  it("returns 0 for an empty column", () => {
    expect(Rules.calculateColumnScore([])).toBe(0);
  });

  it("adds up dice with no repeated values", () => {
    expect(Rules.calculateColumnScore([1, 3, 6])).toBe(10);
  });

  it("multiplies a pair (two 5s = 5 × 2 × 2 = 20)", () => {
    expect(Rules.calculateColumnScore([5, 5])).toBe(20);
  });

  it("multiplies a triplet (three 4s = 4 × 3 × 3 = 36)", () => {
    expect(Rules.calculateColumnScore([4, 4, 4])).toBe(36);
  });

  it("combines a pair with a single die (6, 6, 2 = 24 + 2)", () => {
    expect(Rules.calculateColumnScore([6, 2, 6])).toBe(26);
  });
});

describe("calculatePlayerScore", () => {
  it("adds the scores of the three columns", () => {
    const columns = [[5, 5], [1, 3, 6], [4, 4, 4]];
    expect(Rules.columnScoreSeparated(columns)).toEqual([20, 10, 36]);
    expect(Rules.calculatePlayerScore(columns)).toBe(66);
  });

  it("returns 0 for an empty board", () => {
    expect(Rules.calculatePlayerScore([[], [], []])).toBe(0);
  });
});

describe("removeMatchingDice", () => {
  it("removes every die that matches the placed value", () => {
    expect(Rules.removeMatchingDice([3, 5, 3], 3)).toEqual([5]);
  });

  it("leaves the column untouched when nothing matches", () => {
    expect(Rules.removeMatchingDice([1, 2], 6)).toEqual([1, 2]);
  });

  it("does not modify the original column", () => {
    const column = [4, 4];
    Rules.removeMatchingDice(column, 4);
    expect(column).toEqual([4, 4]);
  });
});

describe("board state", () => {
  it("detects a full column", () => {
    expect(Rules.isColumnFull([1, 2, 3])).toBe(true);
    expect(Rules.isColumnFull([1, 2])).toBe(false);
  });

  it("detects when the whole board is full (game over)", () => {
    expect(Rules.isBoardFull([[1, 2, 3], [4, 5, 6], [1, 1, 1]])).toBe(true);
    expect(Rules.isBoardFull([[1, 2, 3], [4, 5], [1, 1, 1]])).toBe(false);
  });
});
