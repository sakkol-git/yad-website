export interface StoryPhoto {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export type StoryBlock =
  | { type: "text"; text: string }
  | { type: "photo"; photo: StoryPhoto; number: number; side: "left" | "right" }
  /** Several photos with no text between them: shown side by side, not stacked. */
  | { type: "gallery"; photos: { photo: StoryPhoto; number: number }[] };

/** A line that is only "[photo 3]" (English or Khmer word, any case or spacing). */
const MARKER = /^\s*\[\s*(?:photo|រូបថត|រូប)\s*(\d+)\s*\]\s*$/i;

/** Paragraphs longer than this are split at sentence ends so the story stays readable. */
const LONG_PARAGRAPH = 900;
const TARGET_PARAGRAPH = 550;

/** Splits one long paragraph into a few readable ones at sentence ends (English or Khmer). */
export function splitLongParagraph(text: string): string[] {
  if (text.length <= LONG_PARAGRAPH) return [text];
  const sentences = text.match(/[^.!?។៕]+(?:[.!?។៕]+["'”’)\]]*|$)\s*/g) ?? [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (current && current.length + sentence.length > TARGET_PARAGRAPH) {
      chunks.push(current.trim());
      current = "";
    }
    current += sentence;
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

/**
 * Finds paragraphs: blank lines separate them. When the author used no blank lines at all, each
 * line is a paragraph. Very long paragraphs are split at sentence ends.
 */
function toBlocks(text: string): string[] {
  const normalized = text.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];
  const byBlankLine = normalized.split(/\n[ \t]*\n/);
  return byBlankLine.length > 1 ? byBlankLine : normalized.split("\n");
}

interface Options {
  /** Photo 1 is already shown above the story (e.g. the profile portrait). */
  firstShownElsewhere?: boolean;
}

/**
 * Lays out a story with its photos. A line such as "[photo 3]" places that photo exactly there;
 * the other photos are spread evenly through the text (by length, not paragraph count), never
 * two together where there is text to put between them, and never before the first paragraph.
 * Photos alternate right and left so text can flow around them.
 */
export function buildStory(
  text: string,
  photos: StoryPhoto[],
  options: Options = {},
): StoryBlock[] {
  const first = options.firstShownElsewhere ? 2 : 1;
  const usable = (n: number) => n >= first && n <= photos.length;
  const used = new Set<number>();

  // 1. Paragraphs and markers, in reading order.
  type Raw = { type: "text"; text: string } | { type: "marker"; number: number };
  const raw: Raw[] = [];
  for (const block of toBlocks(text)) {
    let lines: string[] = [];
    const flush = () => {
      const joined = lines.join("\n").trim();
      for (const paragraph of joined ? splitLongParagraph(joined) : []) {
        raw.push({ type: "text", text: paragraph });
      }
      lines = [];
    };
    for (const line of block.split("\n")) {
      const marker = line.match(MARKER);
      if (!marker) {
        lines.push(line);
        continue;
      }
      flush();
      const number = Number(marker[1]);
      // Unknown, repeated or reserved numbers are dropped rather than shown as text.
      if (usable(number) && !used.has(number)) {
        used.add(number);
        raw.push({ type: "marker", number });
      }
    }
    flush();
  }

  // 2. Places a photo may go: after a paragraph that isn't already followed by a placed photo.
  const slots: { ordinal: number; end: number }[] = [];
  let ordinal = 0;
  let length = 0;
  raw.forEach((block, index) => {
    if (block.type !== "text") return;
    ordinal++;
    length += block.text.length;
    if (raw[index + 1]?.type !== "marker") slots.push({ ordinal, end: length });
  });

  // 3. Spread the remaining photos evenly through the text, one per place where possible.
  const unplaced: number[] = [];
  for (let n = first; n <= photos.length; n++) if (!used.has(n)) unplaced.push(n);
  const after = new Map<number, number[]>(); // paragraph ordinal -> photo numbers
  const taken = new Set<number>();
  unplaced.forEach((number, i) => {
    let slot = ordinal; // nowhere better: after the last paragraph (0 when there is no text)
    const free = slots.filter((s) => !taken.has(s.ordinal));
    const candidates = free.length > 0 ? free : slots;
    if (candidates.length > 0) {
      const target = ((i + 1) * length) / (unplaced.length + 1);
      slot = candidates.reduce((best, s) =>
        Math.abs(s.end - target) < Math.abs(best.end - target) ? s : best,
      ).ordinal;
    }
    taken.add(slot);
    after.set(slot, [...(after.get(slot) ?? []), number]);
  });

  // 4. Final order; photos that end up next to each other become one gallery row.
  const sequence: (Raw | { type: "photo"; number: number })[] = [];
  for (const n of after.get(0) ?? []) sequence.push({ type: "photo", number: n });
  ordinal = 0;
  for (const block of raw) {
    if (block.type === "marker") {
      sequence.push({ type: "photo", number: block.number });
      continue;
    }
    sequence.push(block);
    ordinal++;
    for (const n of (after.get(ordinal) ?? []).sort((a, b) => a - b)) {
      sequence.push({ type: "photo", number: n });
    }
  }

  const blocks: StoryBlock[] = [];
  let side: "left" | "right" = "right";
  for (let i = 0; i < sequence.length; i++) {
    const item = sequence[i];
    if (item.type === "text") {
      blocks.push(item);
      continue;
    }
    if (item.type === "marker") continue; // already converted above
    const run = [item.number];
    while (sequence[i + 1]?.type === "photo") {
      i++;
      run.push((sequence[i] as { number: number }).number);
    }
    if (run.length === 1) {
      blocks.push({ type: "photo", photo: photos[run[0] - 1], number: run[0], side });
      side = side === "right" ? "left" : "right";
    } else {
      blocks.push({
        type: "gallery",
        photos: run.map((number) => ({ photo: photos[number - 1], number })),
      });
    }
  }
  return blocks;
}
