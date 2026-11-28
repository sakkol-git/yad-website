export interface StoryPhoto {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export type StoryBlock =
  | { type: "text"; text: string }
  | { type: "photo"; photo: StoryPhoto; number: number; side: "left" | "right" };

/** A line that is only "[photo 3]" (English or Khmer word, any case or spacing). */
const MARKER = /^\s*\[\s*(?:photo|រូបថត|រូប)\s*(\d+)\s*\]\s*$/i;

interface Options {
  /** Photo 1 is already shown above the story (e.g. the profile portrait). */
  firstShownElsewhere?: boolean;
}

/**
 * Lays out a story with its photos. The text is split into paragraphs at blank lines. A line such
 * as "[photo 3]" places that photo exactly there; the other photos are spread evenly between
 * paragraphs. Photos alternate right and left so text can flow around them.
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
  const paragraphs = text.replace(/\r\n?/g, "\n").split(/\n[ \t]*\n/);
  for (const paragraph of paragraphs) {
    let lines: string[] = [];
    const flush = () => {
      const joined = lines.join("\n").trim();
      if (joined) raw.push({ type: "text", text: joined });
      lines = [];
    };
    for (const line of paragraph.split("\n")) {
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

  // 2. Spread the photos without a marker evenly between paragraphs, avoiding the places just
  //    before an author-placed photo so two photos never land together.
  const unplaced: number[] = [];
  for (let n = first; n <= photos.length; n++) if (!used.has(n)) unplaced.push(n);
  const slots: number[] = []; // text ordinals (1-based) a photo may follow
  let ordinalSeen = 0;
  raw.forEach((block, index) => {
    if (block.type !== "text") return;
    ordinalSeen++;
    if (raw[index + 1]?.type !== "marker") slots.push(ordinalSeen);
  });
  const after = new Map<number, number[]>(); // text ordinal -> photo numbers (0 = before all)
  unplaced.forEach((number, i) => {
    const slot =
      slots.length === 0
        ? ordinalSeen // no free place: after the last paragraph (0 when there is no text)
        : slots[
            Math.min(slots.length - 1, Math.floor(((i + 1) * slots.length) / (unplaced.length + 1)))
          ];
    after.set(slot, [...(after.get(slot) ?? []), number]);
  });

  // 3. Final order, alternating sides.
  const blocks: StoryBlock[] = [];
  let side: "left" | "right" = "right";
  const addPhoto = (number: number) => {
    blocks.push({ type: "photo", photo: photos[number - 1], number, side });
    side = side === "right" ? "left" : "right";
  };
  (after.get(0) ?? []).forEach(addPhoto);
  let ordinal = 0;
  for (const block of raw) {
    if (block.type === "marker") {
      addPhoto(block.number);
      continue;
    }
    blocks.push(block);
    ordinal++;
    (after.get(ordinal) ?? []).forEach(addPhoto);
  }
  return blocks;
}
