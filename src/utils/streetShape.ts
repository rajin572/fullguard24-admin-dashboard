import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";

export type TPixel = [number, number];

export interface IWall {
  points: TPixel[];
  isMainRoad: boolean;
}

export interface IPixelView {
  /** World pixel position of the view's top-left corner at `zoom`. */
  origin: TPixel;
  width: number;
  height: number;
  zoom: number;
}

const TILE_INDEX_URL = "https://tiles.openfreemap.org/planet";
export const STREET_DATA_ATTRIBUTION =
  '<a href="https://openfreemap.org">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a>';
const TILE_SIZE = 256;
const MAX_TILE_ZOOM = 14;
const MAIN_ROADS = new Set(["motorway", "trunk", "primary"]);
const IGNORED_ROADS = new Set(["path", "track", "ferry", "aerialway"]);
/** Below this zoom main roads are the only roads, so they can't also be the outer limit. */
const MAIN_ROAD_LIMIT_ZOOM = 14;
const MAX_CORNERS = 16;

let tileUrl: Promise<string> | undefined;

const getTileUrl = () => {
  tileUrl ??= fetch(TILE_INDEX_URL, { signal: AbortSignal.timeout(5000) })
    .then((response) => response.json())
    .then((index: { tiles: string[] }) => index.tiles[0])
    .catch((error) => {
      tileUrl = undefined;
      throw error;
    });
  return tileUrl;
};

/** Roads, rivers and coastlines in the view, in view pixels. */
export const loadWalls = async ({ origin, width, height, zoom }: IPixelView): Promise<IWall[]> => {
  const template = await getTileUrl();
  const tileZoom = Math.max(0, Math.min(MAX_TILE_ZOOM, Math.floor(zoom) - 1));
  const size = TILE_SIZE * 2 ** (zoom - tileZoom);
  const tiles: TPixel[] = [];
  for (let x = Math.floor(origin[0] / size); x * size < origin[0] + width; x++) {
    for (let y = Math.floor(origin[1] / size); y * size < origin[1] + height; y++) tiles.push([x, y]);
  }

  const walls = await Promise.all(tiles.map(async ([x, y]) => {
    const url = template.replace("{z}", `${tileZoom}`).replace("{x}", `${x}`).replace("{y}", `${y}`);
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`Street data failed (${response.status})`);
    const { layers } = new VectorTile(new PbfReader(await response.arrayBuffer()));
    const found: IWall[] = [];

    for (const name of ["transportation", "waterway", "water"]) {
      const layer = layers[name];
      for (let i = 0; i < (layer?.length ?? 0); i++) {
        const feature = layer.feature(i);
        const roadClass = String(feature.properties.class);
        if (name === "transportation" && (feature.type !== 2 || IGNORED_ROADS.has(roadClass))) continue;
        const isTileEdge = (a: number, b: number) => (a <= 0 && b <= 0) || (a >= layer.extent && b >= layer.extent);
        for (const line of feature.loadGeometry()) {
          for (let j = 1; j < line.length; j++) {
            const [a, b] = [line[j - 1], line[j]];
            // Water is cut off at the tile border, and that cut is not a shoreline.
            if (name === "water" && (isTileEdge(a.x, b.x) || isTileEdge(a.y, b.y))) continue;
            found.push({
              points: [a, b].map((p): TPixel => [
                (x + p.x / layer.extent) * size - origin[0],
                (y + p.y / layer.extent) * size - origin[1],
              ]),
              isMainRoad: name === "transportation" && MAIN_ROADS.has(roadClass),
            });
          }
        }
      }
    }
    return found;
  }));
  return walls.flat();
};

/** Draws lines without diagonal gaps, so a fill can't slip through a road. */
const drawWalls = (walls: IWall[], width: number, height: number) => {
  const grid = new Uint8Array(width * height);
  for (const { points: [[x0, y0], [x1, y1]] } of walls) {
    if (Math.max(x0, x1) < 0 || Math.max(y0, y1) < 0 || Math.min(x0, x1) >= width || Math.min(y0, y1) >= height) continue;
    const steps = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) || 1;
    for (let i = 0; i <= steps; i++) {
      const x = Math.floor(x0 + ((x1 - x0) * i) / steps);
      const y = Math.floor(y0 + ((y1 - y0) * i) / steps);
      for (const [px, py] of [[x, y], [x + 1, y]]) {
        if (px >= 0 && py >= 0 && px < width && py < height) grid[py * width + px] = 1;
      }
    }
  }
  return grid;
};

/** Gives every area enclosed by walls its own number, starting at 1. */
const labelBlocks = (blocked: Uint8Array, width: number, height: number) => {
  const labels = new Int32Array(width * height);
  const blocks: number[][] = [[]];
  for (let start = 0; start < labels.length; start++) {
    if (blocked[start] || labels[start]) continue;
    const id = blocks.length;
    const cells = [start];
    labels[start] = id;
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const x = cell % width;
      const next = [x > 0 ? cell - 1 : -1, x < width - 1 ? cell + 1 : -1, cell - width, cell + width];
      for (const n of next) {
        if (n < 0 || n >= labels.length || blocked[n] || labels[n]) continue;
        labels[n] = id;
        cells.push(n);
      }
    }
    blocks.push(cells);
  }
  return { labels, blocks };
};

const nearestOpenCell = (blocked: Uint8Array, width: number, height: number, [cx, cy]: TPixel) => {
  let best = -1;
  let bestDistance = Infinity;
  for (let y = Math.max(0, cy - 12); y <= Math.min(height - 1, cy + 12); y++) {
    for (let x = Math.max(0, cx - 12); x <= Math.min(width - 1, cx + 12); x++) {
      const distance = (x - cx) ** 2 + (y - cy) ** 2;
      if (!blocked[y * width + x] && distance < bestDistance) {
        best = y * width + x;
        bestDistance = distance;
      }
    }
  }
  return best;
};

/** `grow` 1 widens the area by `radius` cells, 0 narrows it. */
const spread = (mask: Uint8Array, width: number, height: number, radius: number, grow: 0 | 1) => {
  let current = mask;
  for (let step = 0; step < radius; step++) {
    const next = current.slice();
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const cell = y * width + x;
        if (current[cell] === grow) continue;
        if ([cell - 1, cell + 1, cell - width, cell + width].some((n) => current[n] === grow)) next[cell] = grow;
      }
    }
    current = next;
  }
  return current;
};

/** Drops every part that is not connected to `inside`. */
const keepArea = (mask: Uint8Array, width: number, height: number, inside: number) => {
  const { labels } = labelBlocks(mask.map((cell) => 1 - cell), width, height);
  return mask.map((cell, i) => (cell && labels[i] === labels[inside] ? 1 : 0));
};

/** Walks around the outside of the area that contains `inside`. */
const traceOutline = (mask: Uint8Array, width: number, height: number, inside: number): TPixel[] => {
  if (!mask[inside]) return [];
  const area = keepArea(mask, width, height, inside);
  const isIn = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < height && area[y * width + x] === 1;
  const start = area.indexOf(1);
  const directions: TPixel[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const outline: TPixel[] = [];
  // Follows the cell edges clockwise, keeping the area on the right.
  let [x, y, d] = [start % width, Math.floor(start / width), 0];
  const [startX, startY] = [x, y];
  do {
    outline.push([x, y]);
    [x, y] = [x + directions[d][0], y + directions[d][1]];
    const ahead = [[0, 0], [-1, 0], [-1, -1], [0, -1]];
    const right = ahead[d];
    const left = ahead[(d + 3) % 4];
    if (isIn(x + left[0], y + left[1])) d = (d + 3) % 4;
    else if (!isIn(x + right[0], y + right[1])) d = (d + 1) % 4;
  } while ((x !== startX || y !== startY) && outline.length < width * height);
  return outline;
};

const simplifyLine = (points: TPixel[], tolerance: number): TPixel[] => {
  const [a, b] = [points[0], points[points.length - 1]];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let [index, farthest] = [0, 0];
  points.forEach(([x, y], i) => {
    const distance = length
      ? Math.abs((b[0] - a[0]) * (a[1] - y) - (a[0] - x) * (b[1] - a[1])) / length
      : Math.hypot(x - a[0], y - a[1]);
    if (distance > farthest) [index, farthest] = [i, distance];
  });
  if (farthest <= tolerance) return [a, b];
  return [...simplifyLine(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplifyLine(points.slice(index), tolerance)];
};

const simplifyRing = (ring: TPixel[]): TPixel[] => {
  const half = ring.reduce((best, p, i) =>
    Math.hypot(p[0] - ring[0][0], p[1] - ring[0][1]) > Math.hypot(ring[best][0] - ring[0][0], ring[best][1] - ring[0][1]) ? i : best, 0);
  let result = ring;
  for (let tolerance = 3; result === ring || result.length > MAX_CORNERS; tolerance *= 1.3) {
    result = [
      ...simplifyLine(ring.slice(0, half + 1), tolerance).slice(0, -1),
      ...simplifyLine([...ring.slice(half), ring[0]], tolerance).slice(0, -1),
    ];
  }
  return result;
};

/**
 * Joins the street blocks around a clicked pixel into one shape, about half as tall as the view.
 * Where no road closes an area off, that side is rounded instead.
 */
export const shapeFromWalls = (walls: IWall[], view: IPixelView, click: TPixel): TPixel[] => {
  const width = Math.round(view.width);
  const height = Math.round(view.height);
  const center: TPixel = [Math.round(click[0]), Math.round(click[1])];
  const roads = drawWalls(walls, width, height);
  const inside = nearestOpenCell(roads, width, height, center);
  if (inside < 0) return [];

  const radius = Math.min(width, height) * 0.27;
  const isNear = (cell: number) =>
    ((cell % width) - center[0]) ** 2 / 1.7 + (Math.floor(cell / width) - center[1]) ** 2 <= radius ** 2;
  const isAtEdge = (cell: number) => {
    const x = cell % width;
    return x === 0 || x === width - 1 || cell < width || cell >= width * (height - 1);
  };

  const { labels, blocks } = labelBlocks(roads, width, height);
  const sameSide = view.zoom >= MAIN_ROAD_LIMIT_ZOOM
    ? labelBlocks(drawWalls(walls.filter((wall) => wall.isMainRoad), width, height), width, height).labels
    : null;

  const mask = new Uint8Array(width * height);
  blocks.forEach((cells, id) => {
    if (!cells.length) return;
    const isClicked = id === labels[inside];
    if (cells.some(isAtEdge)) {
      if (isClicked) cells.filter(isNear).forEach((cell) => (mask[cell] = 1));
      return;
    }
    const isSameSide = !sameSide || sameSide[cells[0]] === sameSide[inside];
    if (isClicked || (isSameSide && cells.filter(isNear).length >= cells.length / 2)) cells.forEach((cell) => (mask[cell] = 1));
  });
  mask[inside] = 1;

  const joined = spread(spread(mask, width, height, 3, 1), width, height, 2, 0);
  // Narrowing and widening again cuts off thin tails between roads.
  const core = spread(joined, width, height, 7, 0);
  const trimmed = core[inside] ? spread(keepArea(core, width, height, inside), width, height, 7, 1) : joined;
  const outline = traceOutline(trimmed, width, height, inside);
  return outline.length > 8 ? simplifyRing(outline) : [];
};
