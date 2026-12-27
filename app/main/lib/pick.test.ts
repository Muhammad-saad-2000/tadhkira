import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { Reminder } from "../../types/texts";
import { parseTexts, pickText } from "./pick";

const builtIn = parseTexts(
  fs.readFileSync(
    path.join(__dirname, "../../../resources/texts/texts.json"),
    "utf8",
  ),
);

describe("pickText", () => {
  it("shows every text once before repeating, and never twice in a row", () => {
    let shown: string[] = [];
    const order: Reminder[] = [];
    for (let i = 0; i < builtIn.length * 5; i++) {
      const next = pickText(builtIn, shown);
      shown = next.shown;
      order.push(next.reminder);
    }
    expect(new Set(order.slice(0, builtIn.length)).size).toBe(builtIn.length);
    order.slice(1).forEach((r, i) => expect(r).not.toBe(order[i]));
  });

  it("works with a single text and with texts that were removed", () => {
    const one = [builtIn[0]];
    expect(pickText(one, [one[0].text]).reminder).toBe(one[0]);
    expect(pickText(one, ["removed"]).reminder).toBe(one[0]);
  });
});

describe("parseTexts", () => {
  it("has no duplicates in the built-in file", () => {
    expect(new Set(builtIn.map((t) => t.text)).size).toBe(builtIn.length);
  });

  it("rejects broken files", () => {
    for (const bad of ["", "[]", "{}", '[{"text":"x"}]', "[null]"]) {
      expect(() => parseTexts(bad)).toThrow();
    }
  });
});
