import { describe, expect, it } from "vitest";
import { buildStory, type StoryBlock } from "@/shared/lib/story";

const photos = [1, 2, 3, 4, 5].map((n) => ({ url: `https://x/${n}.webp`, alt: `p${n}` }));
const paragraphs = (count: number) =>
  Array.from({ length: count }, (_, i) => `Paragraph ${i + 1}.`).join("\n\n");

/** "T" for a paragraph, the photo number for a photo, e.g. "T 2 T T 3". */
const shape = (blocks: StoryBlock[]) =>
  blocks.map((b) => (b.type === "text" ? "T" : String(b.number))).join(" ");

describe("buildStory", () => {
  it("spreads photos evenly between paragraphs, skipping the portrait", () => {
    const blocks = buildStory(paragraphs(8), photos, { firstShownElsewhere: true });
    const order = shape(blocks);
    expect(order).toBe("T T 2 T T 3 T 4 T T 5 T");
    // Text before the first photo and after the last, and never two photos in a row.
    expect(order.startsWith("T")).toBe(true);
    expect(order.endsWith("T")).toBe(true);
    expect(order).not.toMatch(/\d \d/);
  });

  it("never starts with a photo and alternates sides", () => {
    const blocks = buildStory(paragraphs(2), photos.slice(0, 3), { firstShownElsewhere: true });
    expect(blocks[0].type).toBe("text");
    const sides = blocks.flatMap((b) => (b.type === "photo" ? [b.side] : []));
    expect(sides).toEqual(["right", "left"]);
  });

  it("puts photos that don't fit after the last paragraph", () => {
    const blocks = buildStory("Only one paragraph.", photos, { firstShownElsewhere: true });
    expect(shape(blocks)).toBe("T 2 3 4 5");
  });

  it("places marked photos exactly and spreads the rest", () => {
    const text = "Intro.\n\nMiddle.\n[photo 4]\nAfter the marker.\n\nEnd.";
    const blocks = buildStory(text, photos, { firstShownElsewhere: true });
    const middle = blocks.findIndex((b) => b.type === "text" && b.text === "Middle.");
    expect(blocks[middle + 1]).toMatchObject({ type: "photo", number: 4 });
    expect(blocks[middle + 2]).toMatchObject({ type: "text", text: "After the marker." });
    const numbers = blocks.flatMap((b) => (b.type === "photo" ? [b.number] : []));
    expect(numbers.sort()).toEqual([2, 3, 4, 5]);
    expect(blocks.some((b) => b.type === "text" && b.text.includes("[photo"))).toBe(false);
  });

  it("drops markers for the portrait, unknown or repeated photos", () => {
    const text = "A.\n[photo 1]\n[photo 9]\n[PHOTO 2]\n[photo 2]\nB.";
    const blocks = buildStory(text, photos.slice(0, 2), { firstShownElsewhere: true });
    expect(shape(blocks)).toBe("T 2 T");
  });

  it("accepts the Khmer word for photo", () => {
    const blocks = buildStory("ក\n[រូបថត 2]\nខ", photos.slice(0, 2), { firstShownElsewhere: true });
    expect(shape(blocks)).toBe("T 2 T");
  });

  it("keeps single line breaks inside a paragraph", () => {
    const blocks = buildStory("Line one\nline two\n\nNext", []);
    expect(blocks).toEqual([
      { type: "text", text: "Line one\nline two" },
      { type: "text", text: "Next" },
    ]);
  });

  it("returns only photos when there is no text", () => {
    expect(shape(buildStory("  \n\n ", photos, { firstShownElsewhere: true }))).toBe("2 3 4 5");
  });

  it("uses every photo when none is shown elsewhere", () => {
    expect(shape(buildStory(paragraphs(1), photos.slice(0, 2)))).toBe("T 1 2");
  });
});
