export type TMapMode = "vector" | "satellite";

export const MAP_TILES: Record<TMapMode, { url: string; attribution: string }> = {
  vector: {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics",
  },
};

/** Every map opens here until there is something to show. */
export const JAMAICA_CENTER: [number, number] = [18.11, -77.3];
export const JAMAICA_ZOOM = 9;

/** OpenStreetMap has no dark tiles, so the light ones are inverted. */
export const MAP_DARK_TILES_CLASS =
  "[&_.leaflet-tile-pane]:[filter:invert(1)_hue-rotate(180deg)_brightness(0.95)_contrast(0.9)_saturate(0.6)]";
