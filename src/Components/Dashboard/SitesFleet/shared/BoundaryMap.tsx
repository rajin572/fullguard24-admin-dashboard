import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, Polygon, TileLayer, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Maximize2, Minimize2, Search, Trash2, Undo2 } from "lucide-react";
import { Input } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";
import { IAreaResult, ILatLng, findAreaAt, searchAreas } from "@/utils/areaBoundary";
import { JAMAICA_CENTER, JAMAICA_ZOOM, MAP_DARK_TILES_CLASS, MAP_TILES, TMapMode } from "@/utils/mapTiles";
import { STREET_DATA_ATTRIBUTION, loadWalls, shapeFromWalls } from "@/utils/streetShape";
import { SF_BTN_CYAN_OUTLINE, SF_BTN_SECONDARY, SF_WIZARD_INPUT } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface BoundaryMapProps {
  value: ILatLng[];
  /** Leave out for a read-only map. */
  onChange?: (points: ILatLng[]) => void;
  className?: string;
}

const handleIcon = (size: number, className: string, content = "") =>
  L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<span class="flex h-full w-full items-center justify-center rounded-full shadow ${className}">${content}</span>`,
  });

const CORNER_ICON = handleIcon(16, "border-2 border-white bg-cyan-500");
const MIDPOINT_ICON = handleIcon(12, "border border-white bg-cyan-500/40");
const MOVE_ICON = handleIcon(
  28,
  "border-2 border-white bg-[#08a4cb] text-white",
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>'
);
/** Shorter sides have no room for a midpoint handle between their corners. */
const MIN_SIDE_FOR_MIDPOINT = 44;

const POLYGON_STYLE = { color: "#22d3ee", weight: 2, fillColor: "#22d3ee", fillOpacity: 0.18 };

const toTuples = (points: ILatLng[]) => points.map((p): [number, number] => [p.lat, p.lng]);

const isInside = (points: ILatLng[], { lat, lng }: ILatLng) =>
  points.reduce((inside, a, i) => {
    const b = points[(i + 1) % points.length];
    const crosses = a.lat > lat !== b.lat > lat && lng < ((b.lng - a.lng) * (lat - a.lat)) / (b.lat - a.lat) + a.lng;
    return crosses ? !inside : inside;
  }, false);

/** Follows the streets around the clicked spot. */
const streetShapeAt = async (map: L.Map, point: ILatLng): Promise<ILatLng[]> => {
  const zoom = map.getZoom();
  const { x: width, y: height } = map.getSize();
  // Centred on the click, so a shape near the edge of the map isn't cut off.
  const origin = map.project([point.lat, point.lng], zoom).subtract([width / 2, height / 2]);
  const view = { origin: [origin.x, origin.y] as [number, number], width, height, zoom };
  return shapeFromWalls(await loadWalls(view), view, [width / 2, height / 2]).map(([x, y]) => {
    const { lat, lng } = map.unproject([x + origin.x, y + origin.y], zoom);
    return { lat, lng };
  });
};

/** Only used when the map data can't be reached. */
const starterShape = (map: L.Map, center: ILatLng): ILatLng[] => {
  const { x, y } = map.latLngToContainerPoint([center.lat, center.lng]);
  const size = map.getSize();
  const radius = Math.min(size.x, size.y) / 4;
  return Array.from({ length: 8 }, (_, i) => {
    const angle = ((i + 0.5) * Math.PI) / 4;
    const { lat, lng } = map.containerPointToLatLng([x + Math.cos(angle) * radius * 1.3, y + Math.sin(angle) * radius]);
    return { lat, lng };
  });
};

/** An outline far bigger than the view is not the place the user pointed at. */
const fitsView = (map: L.Map, outline: ILatLng[]) =>
  map.getBoundsZoom(L.latLngBounds(toTuples(outline))) >= map.getZoom() - 1;

const resize = (points: ILatLng[], factor: number): ILatLng[] => {
  const center = L.latLngBounds(toTuples(points)).getCenter();
  return points.map((p) => ({
    lat: center.lat + (p.lat - center.lat) * factor,
    lng: center.lng + (p.lng - center.lng) * factor,
  }));
};

const Viewport: React.FC<{ points: ILatLng[]; fitKey: number }> = ({ points, fitKey }) => {
  const map = useMap();

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  // Only `fitKey` moves the map; it must stay still while corners are dragged.
  useEffect(() => {
    map.invalidateSize();
    if (points.length) map.fitBounds(L.latLngBounds(toTuples(points)), { padding: [32, 32], maxZoom: 17 });
  }, [map, fitKey]);

  return null;
};

const MapClicks: React.FC<{ onClick: (point: ILatLng, map: L.Map) => void }> = ({ onClick }) => {
  const map = useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng.wrap();
      onClick({ lat, lng }, map);
    },
  });
  return null;
};

interface ShapeHandlesProps {
  points: ILatLng[];
  /** Called while a handle is being dragged. */
  onPreview: (points: ILatLng[]) => void;
  onCommit: (points: ILatLng[]) => void;
}

const ShapeHandles: React.FC<ShapeHandlesProps> = ({ points, onPreview, onCommit }) => {
  const [isMoving, setIsMoving] = useState(false);
  const [zoom, setZoom] = useState<number>();
  const map = useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  // Leaflet puts a marker back when its position array changes, so these stay the same during a drag.
  const { corners, midpoints, center } = useMemo(() => {
    const level = zoom ?? map.getZoom();
    const tuples = toTuples(points);
    return {
      corners: tuples,
      midpoints: tuples.flatMap((a, i) => {
        const b = tuples[(i + 1) % tuples.length];
        const isLongEnough = map.project(a, level).distanceTo(map.project(b, level)) >= MIN_SIDE_FOR_MIDPOINT;
        const position: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        return isLongEnough ? [{ after: i, position }] : [];
      }),
      center: L.latLngBounds(tuples).getCenter(),
    };
  }, [map, points, zoom]);

  const dragHandlers = (next: (position: L.LatLng) => ILatLng[]): L.LeafletEventHandlerFnMap => ({
    drag: (e) => onPreview(next((e.target as L.Marker).getLatLng())),
    dragend: (e) => {
      setIsMoving(false);
      onCommit(next((e.target as L.Marker).getLatLng()));
    },
  });

  return (
    <>
      <Marker
        position={center}
        icon={MOVE_ICON}
        title="Drag to move the whole boundary"
        draggable
        eventHandlers={{
          ...dragHandlers(({ lat, lng }) =>
            points.map((p) => ({ lat: p.lat + lat - center.lat, lng: p.lng + lng - center.lng }))
          ),
          dragstart: () => setIsMoving(true),
        }}
      />
      {!isMoving &&
        midpoints.map(({ after, position }) => (
          <Marker
            key={`midpoint-${after}`}
            position={position}
            icon={MIDPOINT_ICON}
            title="Drag to bend this side"
            draggable
            eventHandlers={dragHandlers(({ lat, lng }) => [...points.slice(0, after + 1), { lat, lng }, ...points.slice(after + 1)])}
          />
        ))}
      {!isMoving &&
        corners.map((position, index) => (
          <Marker
            key={`corner-${index}`}
            position={position}
            icon={CORNER_ICON}
            title="Drag to move, right-click to remove"
            zIndexOffset={1000}
            draggable
            eventHandlers={{
              ...dragHandlers(({ lat, lng }) => points.map((p, i) => (i === index ? { lat, lng } : p))),
              contextmenu: () => {
                if (points.length > 3) onCommit(points.filter((_, i) => i !== index));
              },
            }}
          />
        ))}
    </>
  );
};

const BoundaryMap: React.FC<BoundaryMapProps> = ({ value, onChange, className }) => {
  const [mode, setMode] = useState<TMapMode>("vector");
  const [fitKey, setFitKey] = useState(0);
  const [preview, setPreview] = useState<ILatLng[] | null>(null);
  const mapRef = useRef<L.Map>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<IAreaResult[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState<ILatLng[][]>([]);
  // Bumped by every edit, so a slow lookup never overwrites newer work.
  const lookupId = useRef(0);
  const shape = preview ?? value;

  useEffect(() => () => {
    lookupId.current++;
  }, []);

  const change = (next: ILatLng[]) => {
    lookupId.current++;
    setPreview(null);
    setHistory((prev) => [...prev, value]);
    onChange?.(next);
  };

  const undo = () => {
    const previous = history[history.length - 1];
    if (!previous) return;
    lookupId.current++;
    setHistory((prev) => prev.slice(0, -1));
    onChange?.(previous);
  };

  const handleSearch = async () => {
    const term = query.trim();
    if (!term || isSearching) return;
    const id = ++lookupId.current;
    setIsSearching(true);
    setNotice("");
    try {
      const found = await searchAreas(term);
      if (id !== lookupId.current) return;
      setResults(found);
      if (!found.length) setNotice("No area found. Try another name, or click your site on the map.");
    } catch {
      setNotice("Area search is not available right now. Click your site on the map instead.");
    } finally {
      setIsSearching(false);
    }
  };

  const createShapeAt = async (point: ILatLng, map: L.Map) => {
    const starter = starterShape(map, point);
    const id = ++lookupId.current;
    setIsLocating(true);
    setNotice("");
    const [outline, streets] = await Promise.all([
      findAreaAt(point, map.getZoom()).catch((): ILatLng[] => []),
      streetShapeAt(map, point).catch((): ILatLng[] => []),
    ]);
    setIsLocating(false);
    if (id !== lookupId.current) return;
    if (outline.length && fitsView(map, outline)) {
      change(outline);
      setFitKey((prev) => prev + 1);
    } else if (streets.length) {
      change(streets);
      const bounds = L.latLngBounds(toTuples(streets));
      if (!map.getBounds().contains(bounds)) map.panTo(bounds.getCenter());
    } else {
      change(starter);
      setNotice("Map data is not available right now, so a simple shape was placed. Drag its corners to fit your site.");
    }
  };

  const pickArea = (area: IAreaResult) => {
    setResults(null);
    if (area.boundary.length) {
      change(area.boundary);
      setNotice("");
      setFitKey((prev) => prev + 1);
      return;
    }
    const map = mapRef.current;
    if (!map) return;
    map.setView([area.center.lat, area.center.lng], 15, { animate: false });
    createShapeAt(area.center, map);
  };

  const handleMapClick = (point: ILatLng, map: L.Map) => {
    if (isLocating || isInside(value, point)) return;
    createShapeAt(point, map);
  };

  return (
    <div className={cn("space-y-2", className)}>
      {onChange && (
        <div className="flex flex-wrap gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              handleSearch();
            }}
            placeholder="Search an area to load its boundary, e.g. Portmore"
            aria-label="Search an area"
            className={cn(SF_WIZARD_INPUT, "flex-1 min-w-[200px] shadow-none ring-0!")}
          />
          <Button type="button" onClick={handleSearch} disabled={isSearching || !query.trim()} className={cn(SF_BTN_CYAN_OUTLINE, "h-[34px] gap-1")}>
            <Search className="size-3.5" />
            {isSearching ? "Searching..." : "Search"}
          </Button>
          <Button type="button" onClick={() => change(resize(value, 0.9))} disabled={value.length < 3} className={cn(SF_BTN_SECONDARY, "h-[34px] gap-1")}>
            <Minimize2 className="size-3.5" />
            Smaller
          </Button>
          <Button type="button" onClick={() => change(resize(value, 1 / 0.9))} disabled={value.length < 3} className={cn(SF_BTN_SECONDARY, "h-[34px] gap-1")}>
            <Maximize2 className="size-3.5" />
            Larger
          </Button>
          <Button type="button" onClick={undo} disabled={!history.length} className={cn(SF_BTN_SECONDARY, "h-[34px] gap-1")}>
            <Undo2 className="size-3.5" />
            Undo
          </Button>
          <Button type="button" onClick={() => change([])} disabled={!value.length} className={cn(SF_BTN_SECONDARY, "h-[34px] gap-1")}>
            <Trash2 className="size-3.5" />
            Clear
          </Button>
        </div>
      )}

      {results && results.length > 0 && (
        <ul className="max-h-40 overflow-y-auto rounded-md border border-[#2b3b54] bg-[#05091b] divide-y divide-[#1d2b43]">
          {results.map((area) => (
            <li key={area.id}>
              <button
                type="button"
                onClick={() => pickArea(area)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-slate-200 hover:bg-white/5"
              >
                <MapPin className="size-3.5 shrink-0 text-[#00bbd4]" />
                <span className="min-w-0 flex-1 truncate">{area.name}</span>
                <span className={cn("shrink-0 text-[10px]", area.boundary.length ? "text-[#00d199]" : "text-slate-400")}>
                  {area.boundary.length ? "Official boundary" : "Shape from streets"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {notice && <p className="text-xs text-[#f5b000]">{notice}</p>}

      <div className={cn("relative isolate overflow-hidden rounded-lg border border-[#2b3b54]", onChange ? "h-[380px]" : "h-[280px]")}>
        <MapContainer
          ref={mapRef}
          center={JAMAICA_CENTER}
          zoom={JAMAICA_ZOOM}
          minZoom={2}
          worldCopyJump
          scrollWheelZoom={!!onChange}
          className={cn("absolute inset-0 h-full w-full !bg-[#060d1d]", mode === "vector" && MAP_DARK_TILES_CLASS)}
        >
          <TileLayer key={mode} url={MAP_TILES[mode].url} attribution={onChange ? `${MAP_TILES[mode].attribution} | ${STREET_DATA_ATTRIBUTION}` : MAP_TILES[mode].attribution} maxZoom={19} />
          <Viewport points={value} fitKey={fitKey} />
          {shape.length > 1 && <Polygon positions={toTuples(shape)} pathOptions={POLYGON_STYLE} interactive={false} />}
          {onChange && (
            <>
              <MapClicks onClick={handleMapClick} />
              {value.length > 0 && <ShapeHandles points={value} onPreview={setPreview} onCommit={change} />}
            </>
          )}
        </MapContainer>
        {onChange && !value.length && !isLocating && (
          <p className="pointer-events-none absolute bottom-8 left-1/2 z-[1000] w-max max-w-[90%] -translate-x-1/2 rounded-md border border-[#2b3b54] bg-[#0b1426]/95 px-3 py-1.5 text-center text-xs text-slate-200">
            Zoom in and click your site to create its boundary
          </p>
        )}
        {onChange && (
          <button
            type="button"
            onClick={() => mapRef.current?.setView(JAMAICA_CENTER, JAMAICA_ZOOM)}
            className="absolute left-14 top-2 z-[1000] rounded-md border border-[#2b3b54] bg-[#0b1426]/95 px-2.5 py-1 text-[10px] font-semibold text-slate-300 hover:text-white"
          >
            Jamaica
          </button>
        )}
        {isLocating && (
          <div role="status" className="absolute left-1/2 top-2 z-[1000] -translate-x-1/2 rounded-md border border-[#2b3b54] bg-[#0b1426]/95 px-3 py-1 text-[11px] text-slate-200">
            Finding the area outline...
          </div>
        )}
        <div className="absolute right-2 top-2 z-[1000] flex overflow-hidden rounded-md border border-[#2b3b54] bg-[#0b1426]/95 text-[10px] font-semibold">
          {(["vector", "satellite"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              aria-pressed={mode === option}
              className={cn("px-2.5 py-1 capitalize", mode === option ? "bg-[#08a4cb] text-white" : "text-slate-300 hover:text-white")}
            >
              {option === "vector" ? "Map" : "Satellite"}
            </button>
          ))}
        </div>
      </div>

      {onChange && (
        <p className="text-[11px] text-slate-400">
          {value.length
            ? "Drag a corner to move it, a small dot to bend a side, or the centre button to move the whole shape. Right-click a corner to remove it. Click anywhere else for a new shape."
            : "The shape follows the streets around your click. Zoom in for a smaller area, zoom out for a town or parish."}
        </p>
      )}
    </div>
  );
};

export default BoundaryMap;
