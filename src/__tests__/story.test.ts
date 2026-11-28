import { describe, expect, it } from "vitest";
import { buildStory, splitLongParagraph, type StoryBlock } from "@/shared/lib/story";

const photos = [1, 2, 3, 4, 5].map((n) => ({ url: `https://x/${n}.webp`, alt: `p${n}` }));
const sentence = "My name is Sample and I study in Phnom Penh with support from YAD. ";
const paragraph = (n: number) => `Paragraph ${n}. ${sentence.repeat(3).trim()}`;
const paragraphs = (count: number, join = "\n\n") =>
  Array.from({ length: count }, (_, i) => paragraph(i + 1)).join(join);

/** "T" for a paragraph, the number for a photo, "[2 3]" for photos side by side. */
const shape = (blocks: StoryBlock[]) =>
  blocks
    .map((b) =>
      b.type === "text"
        ? "T"
        : b.type === "photo"
          ? String(b.number)
          : `[${b.photos.map((p) => p.number).join(" ")}]`,
    )
    .join(" ");

describe("buildStory", () => {
  it("spreads photos through the text with text before, after and between them", () => {
    const order = shape(buildStory(paragraphs(8), photos, { firstShownElsewhere: true }));
    expect(order).toMatch(/^T/);
    expect(order).toMatch(/T$/);
    expect(order).not.toMatch(/\d \d|\[/); // no two photos together, no gallery needed
    expect(order.match(/\d/g)).toEqual(["2", "3", "4", "5"]);
  });

  it("treats each line as a paragraph when the story has no blank lines", () => {
    const blocks = buildStory(paragraphs(6, "\n"), photos, { firstShownElsewhere: true });
    expect(blocks.filter((b) => b.type === "text")).toHaveLength(6);
    expect(shape(blocks)).not.toMatch(/\[/);
  });

  it("breaks one huge paragraph at sentence ends so photos can sit inside it", () => {
    const wall = sentence.repeat(60).trim(); // about 4,000 characters, no line breaks
    const blocks = buildStory(wall, photos, { firstShownElsewhere: true });
    const texts = blocks.filter((b) => b.type === "text");
    expect(texts.length).toBeGreaterThan(5);
    expect(texts.every((b) => b.type === "text" && b.text.length <= 700)).toBe(true);
    expect(shape(blocks)).not.toMatch(/\d \d|\[/);
  });

  it("splits Khmer text at the Khmer full stop", () => {
    const khmer = "ខ្ញុំរៀននៅភ្នំពេញ។ ".repeat(80);
    const parts = splitLongParagraph(khmer);
    expect(parts.length).toBeGreaterThan(1);
    expect(parts.every((p) => p.endsWith("។"))).toBe(true);
  });

  it("leaves short paragraphs whole", () => {
    expect(splitLongParagraph("Short. Text.")).toEqual(["Short. Text."]);
  });

  it("shows photos that have nowhere else to go side by side, not stacked", () => {
    const blocks = buildStory("Only one short paragraph.", photos, { firstShownElsewhere: true });
    expect(shape(blocks)).toBe("T [2 3 4 5]");
  });

  it("alternates sides for photos beside the text", () => {
    const blocks = buildStory(paragraphs(6), photos.slice(0, 3), { firstShownElsewhere: true });
    const sides = blocks.flatMap((b) => (b.type === "photo" ? [b.side] : []));
    expect(sides).toEqual(["right", "left"]);
  });

  it("places marked photos exactly and spreads the rest", () => {
    const text = `${paragraph(1)}\n\n${paragraph(2)}\n[photo 4]\n${paragraph(3)}\n\n${paragraph(4)}`;
    const blocks = buildStory(text, photos, { firstShownElsewhere: true });
    const second = blocks.findIndex((b) => b.type === "text" && b.text.startsWith("Paragraph 2"));
    expect(blocks[second + 1]).toMatchObject({ type: "photo", number: 4 });
    expect(blocks.some((b) => b.type === "text" && b.text.includes("[photo"))).toBe(false);
    expect(shape(blocks).match(/\d+/g)?.filter((n) => Number(n) < 6).sort()).toEqual([
      "2",
      "3",
      "4",
      "5",
    ]);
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

  it("keeps single line breaks inside a paragraph when blank lines are used", () => {
    expect(buildStory("Line one\nline two\n\nNext", [])).toEqual([
      { type: "text", text: "Line one\nline two" },
      { type: "text", text: "Next" },
    ]);
  });

  it("returns only photos when there is no text", () => {
    expect(shape(buildStory("  \n\n ", photos, { firstShownElsewhere: true }))).toBe("[2 3 4 5]");
  });

  it("uses every photo when none is shown elsewhere", () => {
    expect(shape(buildStory(paragraphs(3), photos.slice(0, 2)))).toMatch(/^T 1 T 2 T$/);
  });
});
