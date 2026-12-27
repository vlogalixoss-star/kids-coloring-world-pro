/**
 * Real completion detection for a coloring page.
 *
 * The app paints on a free canvas (brush/crayon/bucket), so individual
 * regions are not tracked as objects. Instead we measure the actual
 * painted pixels against the line-art mask:
 *  - Downsample to a grid; cells on a black line are barriers.
 *  - Connected non-barrier cells form regions (flood-fill components).
 *  - Regions touching the canvas border are background and are ignored,
 *    so the child does not have to color the whole background.
 *  - Tiny regions (specks between lines) are ignored.
 *  - The page is complete when every remaining enclosed region is at
 *    least REGION_FILLED_RATIO colored.
 *  - If a page has no enclosed regions at all (open line art), fall back
 *    to overall coverage of the non-line area.
 */

export interface CompletionAnalysis {
  complete: boolean;
  enclosedRegions: number;
  filledRegions: number;
  /** 0..1 share of enclosed-region cells that are colored. */
  enclosedCoverage: number;
  /** 0..1 share of all non-line cells that are colored. */
  overallCoverage: number;
}

const GRID_STEP = 4; // 800px canvas -> 200x200 grid
const LINE_BARRIER_ALPHA = 80;
const REGION_FILLED_RATIO = 0.65;
const MIN_REGION_CELLS = 40; // ~0.1% of the grid; ignores specks
const FALLBACK_COVERAGE = 0.85;

function isColored(data: Uint8ClampedArray, pixelIndex: number): boolean {
  const i = pixelIndex * 4;
  return data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245;
}

export function analyzeCompletion(
  colorData: Uint8ClampedArray,
  lineMask: Uint8Array | null,
  canvasSize: number
): CompletionAnalysis {
  const grid = Math.floor(canvasSize / GRID_STEP);
  const total = grid * grid;
  const barrier = new Uint8Array(total);
  const colored = new Uint8Array(total);
  let nonLineCells = 0;
  let coloredCells = 0;

  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      const px = gx * GRID_STEP + GRID_STEP / 2;
      const py = gy * GRID_STEP + GRID_STEP / 2;
      const p = py * canvasSize + px;
      const cell = gy * grid + gx;
      if (lineMask && lineMask[p] > LINE_BARRIER_ALPHA) {
        barrier[cell] = 1;
        continue;
      }
      nonLineCells++;
      if (isColored(colorData, p)) {
        colored[cell] = 1;
        coloredCells++;
      }
    }
  }

  const overallCoverage = nonLineCells > 0 ? coloredCells / nonLineCells : 0;

  // Connected components of non-barrier cells (iterative flood fill).
  const visited = new Uint8Array(total);
  const stack: number[] = [];
  let enclosedRegions = 0;
  let filledRegions = 0;
  let enclosedCells = 0;
  let enclosedColored = 0;

  for (let start = 0; start < total; start++) {
    if (barrier[start] || visited[start]) continue;
    let cells = 0;
    let coloredInRegion = 0;
    let touchesBorder = false;
    stack.length = 0;
    stack.push(start);
    visited[start] = 1;
    while (stack.length > 0) {
      const cell = stack.pop() as number;
      cells++;
      if (colored[cell]) coloredInRegion++;
      const x = cell % grid;
      const y = Math.floor(cell / grid);
      if (x === 0 || y === 0 || x === grid - 1 || y === grid - 1) touchesBorder = true;
      if (x > 0 && !barrier[cell - 1] && !visited[cell - 1]) {
        visited[cell - 1] = 1;
        stack.push(cell - 1);
      }
      if (x < grid - 1 && !barrier[cell + 1] && !visited[cell + 1]) {
        visited[cell + 1] = 1;
        stack.push(cell + 1);
      }
      if (y > 0 && !barrier[cell - grid] && !visited[cell - grid]) {
        visited[cell - grid] = 1;
        stack.push(cell - grid);
      }
      if (y < grid - 1 && !barrier[cell + grid] && !visited[cell + grid]) {
        visited[cell + grid] = 1;
        stack.push(cell + grid);
      }
    }
    if (touchesBorder || cells < MIN_REGION_CELLS) continue;
    enclosedRegions++;
    enclosedCells += cells;
    enclosedColored += coloredInRegion;
    if (coloredInRegion / cells >= REGION_FILLED_RATIO) filledRegions++;
  }

  const enclosedCoverage = enclosedCells > 0 ? enclosedColored / enclosedCells : 0;
  const complete =
    enclosedRegions > 0
      ? filledRegions === enclosedRegions
      : overallCoverage >= FALLBACK_COVERAGE;

  return { complete, enclosedRegions, filledRegions, enclosedCoverage, overallCoverage };
}

/**
 * Next picture to play: the first page after the current one (wrapping
 * around) that is unlocked and not completed-locked. Null when none left.
 */
export function findNextPlayablePage<T extends { id: string }>(
  pages: T[],
  currentPageId: string,
  isUnlocked: (pageId: string) => boolean,
  lockedCompletedIds: ReadonlySet<string> | string[]
): T | null {
  const locked =
    lockedCompletedIds instanceof Set ? lockedCompletedIds : new Set(lockedCompletedIds);
  const startIdx = pages.findIndex((p) => p.id === currentPageId);
  for (let step = 1; step <= pages.length; step++) {
    const candidate = pages[(startIdx + step + pages.length) % pages.length];
    if (candidate.id === currentPageId) continue;
    if (!locked.has(candidate.id) && isUnlocked(candidate.id)) return candidate;
  }
  return null;
}
