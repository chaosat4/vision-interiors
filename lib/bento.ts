import type { CSSProperties } from "react";

/**
 * Gap-free bento layout on a 12-column grid.
 *
 * Items are packed into blocks, and every block fills all 12 columns and the
 * same number of rows. Blocks then stack, so there is never an empty cell, for
 * any item count (including a short last page).
 *
 * Blocks, in rows of the grid's `grid-auto-rows` unit:
 *   featureLeft  (3 items)  big 7x6 on the left, two 5x3 stacked on the right
 *   featureRight (3 items)  mirror of featureLeft
 *   duoWide      (2 items)  7x5 | 5x5
 *   duoNarrow    (2 items)  5x5 | 7x5
 *   trio         (3 items)  4x4 | 4x4 | 4x4
 *   solo         (1 item)   12x6, only when there is a single item
 *
 * Each item gets `--bento-column` / `--bento-row` custom properties; the grid's
 * CSS applies them (and can ignore them on small screens).
 */

type Placement = {
  column: number;
  columnSpan: number;
  row: number;
  rowSpan: number;
};

type Block = {
  rows: number;
  cells: Omit<Placement, "row">[];
  cellRows: number[];
};

const BLOCKS = {
  featureLeft: {
    rows: 6,
    cells: [
      { column: 1, columnSpan: 7, rowSpan: 6 },
      { column: 8, columnSpan: 5, rowSpan: 3 },
      { column: 8, columnSpan: 5, rowSpan: 3 },
    ],
    cellRows: [0, 0, 3],
  },
  featureRight: {
    rows: 6,
    cells: [
      { column: 6, columnSpan: 7, rowSpan: 6 },
      { column: 1, columnSpan: 5, rowSpan: 3 },
      { column: 1, columnSpan: 5, rowSpan: 3 },
    ],
    cellRows: [0, 0, 3],
  },
  duoWide: {
    rows: 5,
    cells: [
      { column: 1, columnSpan: 7, rowSpan: 5 },
      { column: 8, columnSpan: 5, rowSpan: 5 },
    ],
    cellRows: [0, 0],
  },
  duoNarrow: {
    rows: 5,
    cells: [
      { column: 1, columnSpan: 5, rowSpan: 5 },
      { column: 6, columnSpan: 7, rowSpan: 5 },
    ],
    cellRows: [0, 0],
  },
  trio: {
    rows: 4,
    cells: [
      { column: 1, columnSpan: 4, rowSpan: 4 },
      { column: 5, columnSpan: 4, rowSpan: 4 },
      { column: 9, columnSpan: 4, rowSpan: 4 },
    ],
    cellRows: [0, 0, 0],
  },
  solo: {
    rows: 6,
    cells: [{ column: 1, columnSpan: 12, rowSpan: 6 }],
    cellRows: [0],
  },
} satisfies Record<string, Block>;

type BlockName = keyof typeof BLOCKS;

/** The repeating rhythm; 16 items per cycle. */
const RHYTHM: BlockName[] = [
  "featureLeft",
  "trio",
  "duoWide",
  "featureRight",
  "duoNarrow",
  "trio",
];

function blockSize(name: BlockName): number {
  return BLOCKS[name].cells.length;
}

function pickBlocks(count: number): BlockName[] {
  const picked: BlockName[] = [];
  let remaining = count;
  let step = 0;
  let duoCount = 0;
  let featureCount = 0;

  const nextDuo = (): BlockName => (duoCount++ % 2 === 0 ? "duoWide" : "duoNarrow");
  const nextFeature = (): BlockName =>
    featureCount++ % 2 === 0 ? "featureLeft" : "featureRight";

  while (remaining > 0) {
    let name = RHYTHM[step % RHYTHM.length];
    step += 1;

    if (remaining === 1) {
      // A lone leftover only happens for a single-item list; otherwise the
      // look-ahead below never leaves exactly one item behind.
      name = "solo";
    } else if (remaining === 2) {
      name = nextDuo();
    } else if (remaining === 3) {
      name = name === "trio" ? "trio" : nextFeature();
    } else if (remaining - blockSize(name) === 1) {
      // Taking this block would strand one item, so take the other size.
      name = blockSize(name) === 3 ? nextDuo() : "trio";
    } else if (name.startsWith("duo")) {
      name = nextDuo();
    } else if (name.startsWith("feature")) {
      name = nextFeature();
    }

    picked.push(name);
    remaining -= blockSize(name);
  }

  return picked;
}

/** Grid placement for `count` items, in order. */
export function bentoPlacements(count: number): Placement[] {
  const placements: Placement[] = [];
  let rowOffset = 1;

  for (const name of pickBlocks(count)) {
    const block: Block = BLOCKS[name];

    block.cells.forEach((cell, index) => {
      placements.push({ ...cell, row: rowOffset + block.cellRows[index] });
    });

    rowOffset += block.rows;
  }

  return placements;
}

/** Inline style carrying one item's placement as CSS custom properties. */
export function bentoStyle(placement: Placement | undefined): CSSProperties {
  if (!placement) {
    return {};
  }

  return {
    "--bento-column": `${placement.column} / span ${placement.columnSpan}`,
    "--bento-row": `${placement.row} / span ${placement.rowSpan}`,
  } as CSSProperties;
}
