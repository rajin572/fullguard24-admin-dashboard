import React, { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { MapPinOff } from "lucide-react";
import { IPriorityAlert } from "@/types";
import { cn } from "@/lib/utils";

interface TacticalGeofenceMapProps {
  alerts: IPriorityAlert[];
  activeAlert?: IPriorityAlert;
  coordinatesGrid: string;
  mapMode: "vector" | "satellite";
  onSelectAlert: (alert: IPriorityAlert) => void;
}

type LatLng = { lat: number; lng: number };

const TILES = {
  vector: {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics",
  },
};

const ICONS = {
  selected: L.divIcon({
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    html: '<span class="relative flex h-9 w-9 items-center justify-center"><span class="absolute inline-flex h-9 w-9 animate-ping rounded-full bg-red-500 opacity-60"></span><span class="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-red-600 shadow-lg shadow-red-500/60"></span></span>',
  }),
  open: L.divIcon({
    className: "",
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    html: '<span class="block h-3.5 w-3.5 rounded-full border-2 border-white bg-red-500 shadow"></span>',
  }),
  closed: L.divIcon({
    className: "",
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    html: '<span class="block h-3 w-3 rounded-full border-2 border-white/80 bg-slate-500 shadow"></span>',
  }),
};

const DEFAULT_CENTER: [number, number] = [20, 0];

// Keeps the Leaflet viewport in sync with the selection and the container size.
const MapViewport: React.FC<{ focus?: LatLng; points: LatLng[] }> = ({ focus, points }) => {
  const map = useMap();
  const focusKey = focus ? `${focus.lat},${focus.lng}` : "";
  const pointsKey = points.map((p) => `${p.lat},${p.lng}`).join("|");

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  useEffect(() => {
    if (focus) {
      map.flyTo([focus.lat, focus.lng], 16, { duration: 0.8 });
      return;
    }
    if (points.length) {
      map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), { padding: [48, 48], maxZoom: 15 });
    } else {
      map.setView(DEFAULT_CENTER, 2);
    }
    // Keys stand in for the arrays so polling re-renders don't move the map.
  }, [map, focusKey, pointsKey]);

  return null;
};

const TacticalGeofenceMap: React.FC<TacticalGeofenceMapProps> = ({
  alerts,
  activeAlert,
  coordinatesGrid,
  mapMode,
  onSelectAlert,
}) => {
  const mapped = alerts.filter((alert): alert is IPriorityAlert & { coordinates: LatLng } => !!alert.coordinates);
  const tiles = TILES[mapMode];

  return (
    <div className="bg-[#081022] border border-[#18233c] rounded-xl flex flex-col h-full overflow-hidden shadow-xl relative isolate min-h-[600px] lg:min-h-[720px]">
      {/* Top bar */}
      <div className="px-4 py-2 bg-[#091326]/90 border-b border-[#18233c] flex items-center justify-between z-10">
        <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wide">{coordinatesGrid}</span>
        <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-wider">
          {mapped.length} on map
        </span>
      </div>

      {/* Map */}
      <div className="relative flex-1 w-full">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={2}
          minZoom={2}
          worldCopyJump
          scrollWheelZoom
          className={cn(
            "absolute inset-0 h-full w-full !bg-[#060d1d]",
            mapMode === "vector" &&
              "[&_.leaflet-tile-pane]:[filter:invert(1)_hue-rotate(180deg)_brightness(0.95)_contrast(0.9)_saturate(0.6)]"
          )}
        >
          <TileLayer key={mapMode} url={tiles.url} attribution={tiles.attribution} maxZoom={19} />
          <MapViewport focus={activeAlert?.coordinates} points={mapped.map((a) => a.coordinates)} />

          {mapped.map((alert) => {
            const isSelected = alert._id === activeAlert?._id;
            return (
              <Marker
                key={alert._id}
                position={[alert.coordinates.lat, alert.coordinates.lng]}
                icon={isSelected ? ICONS.selected : alert.isClosed ? ICONS.closed : ICONS.open}
                zIndexOffset={isSelected ? 1000 : 0}
                eventHandlers={{ click: () => onSelectAlert(alert) }}
              >
                <Tooltip
                  key={isSelected ? "pinned" : "hover"}
                  permanent={isSelected}
                  direction="top"
                  offset={[0, isSelected ? -14 : -8]}
                  className="live-ops-tooltip"
                >
                  <span className="font-semibold">{alert.siteName}</span>
                  <span className="block text-[10px] opacity-80">{alert.location}</span>
                  {isSelected && alert.assignedOfficer && (
                    <span className="block text-[10px] text-cyan-300">Responding: {alert.assignedOfficer}</span>
                  )}
                </Tooltip>
              </Marker>
            );
          })}
        </MapContainer>

        {/* No-GPS notice */}
        {activeAlert && !activeAlert.coordinates && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] max-w-[85%] bg-[#0b1426]/95 border border-amber-800/80 rounded-lg px-3 py-2 shadow-xl flex items-start gap-2 text-xs">
            <MapPinOff className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-semibold text-amber-300">No GPS for this {activeAlert.type === "INCIDENT" ? "incident" : "alert"}</p>
              <p className="text-slate-300 truncate" title={activeAlert.location}>
                {activeAlert.location}
              </p>
            </div>
          </div>
        )}
        {mapped.length === 0 && !(activeAlert && !activeAlert.coordinates) && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] bg-[#0b1426]/95 border border-[#1f2e4d] rounded-lg px-3 py-2 text-xs text-slate-300">
            No alerts with GPS in this list.
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="px-4 py-2.5 bg-[#091326] border-t border-[#18233c] flex flex-wrap items-center gap-4 text-xs z-10">
        <span className="text-slate-400 text-[11px] font-semibold">Map Legend:</span>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-3 h-3 rounded-full bg-red-600 ring-4 ring-red-500/30 inline-block" />
          <span>Selected alert</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-white inline-block" />
          <span>Open SOS</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500 border border-white/80 inline-block" />
          <span>Closed SOS</span>
        </div>
        <span className="text-[10px] text-slate-500 ml-auto">Incidents have no GPS yet</span>
      </div>
    </div>
  );
};

export default TacticalGeofenceMap;
