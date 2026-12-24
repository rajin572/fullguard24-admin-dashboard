import L from "leaflet";

export interface ILatLng {
  lat: number;
  lng: number;
}

export interface IAreaResult {
  id: number;
  name: string;
  center: ILatLng;
  /** Empty when OpenStreetMap only knows the place as a single point. */
  boundary: ILatLng[];
}

type Ring = [number, number][];

interface INominatimPlace {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  geojson?: { type: string; coordinates: unknown };
}

const NOMINATIM_URL = "https://nominatim.openstreetmap.org";
/** Few enough to drag by hand. Each point is also two form fields, and PHP drops fields after 1000. */
const MAX_BOUNDARY_POINTS = 30;

const ringArea = (ring: Ring) =>
  Math.abs(ring.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = ring[(i + 1) % ring.length];
    return sum + x * nextY - nextX * y;
  }, 0));

const simplify = (ring: Ring): ILatLng[] => {
  // GeoJSON repeats the first point at the end; our polygon closes itself.
  let points = ring.slice(0, -1).map(([lng, lat]) => L.point(lng, lat));
  for (let tolerance = 0.00005; points.length > MAX_BOUNDARY_POINTS; tolerance *= 1.5) {
    points = L.LineUtil.simplify(points, tolerance);
  }
  return points.map((p) => ({ lat: p.y, lng: p.x }));
};

const toBoundary = (geojson: INominatimPlace["geojson"]): ILatLng[] => {
  if (geojson?.type === "Polygon") return simplify((geojson.coordinates as Ring[])[0]);
  if (geojson?.type === "MultiPolygon") {
    const outerRings = (geojson.coordinates as Ring[][]).map((polygon) => polygon[0]);
    return simplify(outerRings.reduce((a, b) => (ringArea(b) > ringArea(a) ? b : a)));
  }
  return [];
};

/** Looks up a place on OpenStreetMap. Places that have an outline are listed first. */
export const searchAreas = async (query: string): Promise<IAreaResult[]> => {
  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    polygon_geojson: "1",
    polygon_threshold: "0.0001",
    "accept-language": "en",
    limit: "8",
    // Lists places in Jamaica first; other countries can still be found.
    viewbox: "-78.5,18.6,-76.1,17.6",
  });
  const response = await fetch(`${NOMINATIM_URL}/search?${params}`);
  if (!response.ok) throw new Error(`Area search failed (${response.status})`);
  const places: INominatimPlace[] = await response.json();
  return places
    .map((place) => ({
      id: place.place_id,
      name: place.display_name,
      center: { lat: Number(place.lat), lng: Number(place.lon) },
      boundary: toBoundary(place.geojson),
    }))
    .sort((a, b) => Number(b.boundary.length > 0) - Number(a.boundary.length > 0));
};

/** Nominatim detail levels: 14 is a neighbourhood, 8 is a parish or district. */
const NEIGHBOURHOOD_LEVEL = 14;
const DISTRICT_LEVEL = 8;

const outlineAt = async (point: ILatLng, level: number): Promise<ILatLng[]> => {
  const params = new URLSearchParams({
    lat: String(point.lat),
    lon: String(point.lng),
    zoom: String(level),
    format: "jsonv2",
    polygon_geojson: "1",
    polygon_threshold: "0.0001",
  });
  const response = await fetch(`${NOMINATIM_URL}/reverse?${params}`, { signal: AbortSignal.timeout(3000) });
  if (!response.ok) throw new Error(`Area lookup failed (${response.status})`);
  const place: Partial<INominatimPlace> = await response.json();
  return toBoundary(place.geojson);
};

/**
 * Outline of the area under a point, at the detail the map is zoomed to. Empty when there is none.
 * Many towns are only a point on OpenStreetMap, so a zoomed-out map falls back to the district.
 */
export const findAreaAt = async (point: ILatLng, mapZoom: number): Promise<ILatLng[]> => {
  const level = Math.min(Math.round(mapZoom), NEIGHBOURHOOD_LEVEL);
  const outline = await outlineAt(point, level);
  if (outline.length || level <= DISTRICT_LEVEL || level >= 12) return outline;
  return outlineAt(point, DISTRICT_LEVEL);
};
