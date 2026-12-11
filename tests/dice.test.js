import { describe, it, expect } from "vitest";
import Dice from "../js/classes/dice.js";

describe("Dice", () => {
  it("starts with no value", () => {
    expect(new Dice().value).toBeNull();
  });

  it("always rolls a whole number between 1 and 6", () => {
    const dice = new Dice();
    for (let i = 0; i < 500; i++) {
      const value = dice.throw();
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(6);
      expect(dice.value).toBe(value);
    }
  });
});
