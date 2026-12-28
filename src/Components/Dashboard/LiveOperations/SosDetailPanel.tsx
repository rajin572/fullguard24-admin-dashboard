import React from "react";
import { CheckCircle2, Headphones, Mail, MapPin, MicOff, Phone, ShieldCheck, UserRound, Volume2, VolumeX } from "lucide-react";
import { IPanicAlertDetail } from "@/types";
import { useGetPanicAlertQuery } from "@/redux/features/liveOperations/liveOperationsApi";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import useSosAudio from "@/hooks/useSosAudio";
import { formatLastActive } from "@/utils/activityTime";
import { formetDateAndTime } from "@/utils/dateFormet";
import { cn } from "@/lib/utils";
import { personName } from "@/utils/personName";
import { SOS_STATUS_LABEL, sosLot } from "./alertMappers";

interface SosDetailPanelProps {
  sosId: number;
  onDispatch: (sos: IPanicAlertDetail) => void;
  onResolve: (sos: IPanicAlertDetail) => void;
}

const statusClassName: Record<string, string> = {
  active: "text-red-400",
  dispatched: "text-cyan-400",
  resolved: "text-emerald-400",
  cancelled: "text-slate-400",
};

const sectionTitle = "text-[10px] font-bold text-slate-400 uppercase tracking-wider";
const card = "bg-[#070e1e] border border-[#18233c] rounded-lg p-3";

const SosAudioCard: React.FC<{ sos: IPanicAlertDetail }> = ({ sos }) => {
  const audio = useSosAudio(sos.id);
  const isLive = audio.state === "listening";
  // While connected, the controls stay: the audio can come back, and it must be possible to stop it.
  const isConnected = isLive || audio.state === "connecting";

  return (
    <div className={cn(card, "space-y-2", isLive && "border-red-800/80")}>
      <div className="flex items-center justify-between">
        <h4 className={sectionTitle}>Live Audio</h4>
        {isLive && (
          <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Connected
          </span>
        )}
      </div>

      {!sos.is_audio_streaming && !isConnected ? (
        <p className="text-slate-400">The resident's device is not streaming audio for this SOS.</p>
      ) : (
        <>
          <p className="text-slate-400">
            {audio.state === "idle" && "Listen to the resident's microphone in real time."}
            {audio.state === "connecting" && "Connecting to the audio channel..."}
            {isLive &&
              (audio.speakers > 0
                ? "Receiving audio from the resident."
                : sos.is_audio_streaming
                  ? "Joined the channel. Waiting for the resident's device to send audio..."
                  : "The resident's device stopped sending audio. It will play here if it starts again.")}
            {audio.state === "error" && <span className="text-red-400">{audio.error}</span>}
          </p>
          {sos.is_audio_muted && (
            <p className="flex items-center gap-1.5 text-amber-400">
              <MicOff className="w-3.5 h-3.5" /> The resident's microphone is muted.
            </p>
          )}
          <div className="flex items-center gap-2">
            {isLive ? (
              <>
                <button
                  type="button"
                  onClick={() => void audio.stop()}
                  className="flex-1 py-1.5 px-3 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold text-xs transition-colors"
                >
                  Stop Listening
                </button>
                <button
                  type="button"
                  onClick={audio.toggleMute}
                  title={audio.muted ? "Unmute" : "Mute"}
                  className="py-1.5 px-3 rounded-lg border border-[#1f2e4d] bg-[#0b1426] hover:bg-[#13223f] text-slate-200 transition-colors"
                >
                  {audio.muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={audio.state === "connecting"}
                onClick={() => void audio.listen()}
                className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Headphones className="w-3.5 h-3.5" />
                {audio.state === "error" ? "Try Again" : audio.state === "connecting" ? "Connecting..." : "Listen Live"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const SosDetailPanel: React.FC<SosDetailPanelProps> = ({ sosId, onDispatch, onResolve }) => {
  const { data, isFetching, isError, refetch } = useGetPanicAlertQuery(sosId);
  const sos = data?.data?.id === sosId ? data.data : undefined;

  if (!sos) {
    return (
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-6 shadow-lg flex flex-col items-center justify-center gap-3 min-h-60 text-sm text-slate-400">
        {isFetching || !isError ? (
          <SpinLoader />
        ) : (
          <>
            <p>Couldn't load this SOS.</p>
            <button type="button" onClick={() => refetch()} className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs">
              Retry
            </button>
          </>
        )}
      </div>
    );
  }

  const isClosed = sos.status === "resolved" || sos.status === "cancelled";
  const lot = sosLot(sos);
  const reporterName = personName(sos.user) || "Unknown resident";
  const hasCoordinates = sos.latitude != null && sos.longitude != null;
  const hasDispatch = !!(sos.responding_officer || sos.patrol_unit);

  const timeline = [
    { label: "SOS Triggered", at: sos.triggered_at, note: `By ${reporterName}` },
    sos.dispatched_at && {
      label: "Patrol Dispatched",
      at: sos.dispatched_at,
      note: [sos.responding_officer, sos.patrol_unit].filter(Boolean).join(" • "),
    },
    sos.resolved_at && { label: "Resolved", at: sos.resolved_at, note: "" },
    sos.cancelled_at && { label: "Cancelled", at: sos.cancelled_at, note: "" },
  ].filter((step): step is { label: string; at: string; note: string } => !!step);

  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-4 shadow-lg text-xs">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pb-1.5 border-b border-[#18233c]">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-red-950/80 text-red-400 border border-red-800">
            Resident SOS
          </span>
          <span className="font-mono text-cyan-400 font-bold text-xs tracking-wide">{sos.alert_code}</span>
        </div>

        <div className="mt-2.5">
          <h2 className="text-lg font-bold text-white tracking-tight">{reporterName}</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {[lot && `Lot ${lot}`, sos.community?.name].filter(Boolean).join(" • ") || "Location not provided"}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-[#18233c] text-[11px]">
          <div>
            <span className="text-slate-400 block text-[10px]">Triggered</span>
            <span className="font-bold text-white" title={formetDateAndTime(sos.triggered_at)}>
              {formatLastActive(sos.triggered_at)}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">ETA</span>
            <span className="font-mono font-bold text-cyan-400">
              {sos.eta_minutes != null ? `${sos.eta_minutes} min` : "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Status</span>
            <span className={cn("font-bold uppercase tracking-wider", statusClassName[sos.status] ?? "text-white")}>
              {SOS_STATUS_LABEL[sos.status] ?? sos.status}
            </span>
          </div>
        </div>
      </div>

      {!isClosed && <SosAudioCard sos={sos} />}

      {/* Resident */}
      <div className={cn(card, "space-y-1.5")}>
        <h4 className={sectionTitle}>Resident</h4>
        <p className="flex items-center gap-1.5 text-slate-200 font-semibold">
          <UserRound className="w-3.5 h-3.5 text-slate-400" />
          {reporterName}
          {lot && <span className="text-slate-400 font-normal">• Lot {lot}</span>}
        </p>
        {sos.user?.phone && (
          <a href={`tel:${sos.user.phone}`} className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 w-fit">
            <Phone className="w-3.5 h-3.5" /> {sos.user.phone}
          </a>
        )}
        {sos.user?.email && (
          <a href={`mailto:${sos.user.email}`} className="flex items-center gap-1.5 text-slate-300 hover:text-white w-fit">
            <Mail className="w-3.5 h-3.5 text-slate-400" /> {sos.user.email}
          </a>
        )}
        {hasCoordinates && (
          <a
            href={`https://www.google.com/maps?q=${sos.latitude},${sos.longitude}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white w-fit font-mono"
          >
            <MapPin className="w-3.5 h-3.5 text-red-400" /> {sos.latitude?.toFixed(5)}, {sos.longitude?.toFixed(5)}
          </a>
        )}
      </div>

      {/* Response unit + actions */}
      <div className={cn(card, "space-y-2.5")}>
        <h4 className={sectionTitle}>Response Unit</h4>
        {hasDispatch ? (
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-slate-200 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              {sos.responding_officer || "Officer not named"}
              {sos.patrol_unit && <span className="text-slate-400 font-normal">• {sos.patrol_unit}</span>}
            </p>
            {sos.patrol_phone && (
              <a href={`tel:${sos.patrol_phone}`} className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 w-fit">
                <Phone className="w-3.5 h-3.5" /> {sos.patrol_phone}
              </a>
            )}
          </div>
        ) : (
          <p className="text-slate-400">No patrol dispatched yet.</p>
        )}

        {!isClosed && (
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onDispatch(sos)}
              className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md transition-colors"
            >
              {hasDispatch ? "Update Dispatch" : "Dispatch Unit"}
            </button>
            <button
              type="button"
              onClick={() => onResolve(sos)}
              className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Mark as Resolved
            </button>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-2">
        <h4 className={sectionTitle}>Activity Timeline</h4>
        <div className={cn(card, "space-y-2.5")}>
          {timeline.map((step, index) => (
            <div key={step.label} className="flex gap-2.5">
              <div className="flex flex-col items-center pt-1">
                <span className={cn("w-2 h-2 rounded-full", index === timeline.length - 1 ? "bg-cyan-400" : "bg-slate-500")} />
                {index < timeline.length - 1 && <span className="w-px flex-1 bg-[#1f2e4d] mt-1" />}
              </div>
              <div className="flex-1 min-w-0 pb-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-200 font-semibold">{step.label}</span>
                  <span className="font-mono text-[10px] text-slate-400 shrink-0" title={formetDateAndTime(step.at)}>
                    {formatLastActive(step.at)}
                  </span>
                </div>
                {step.note && <p className="text-[11px] text-slate-400 mt-0.5">{step.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SosDetailPanel;
