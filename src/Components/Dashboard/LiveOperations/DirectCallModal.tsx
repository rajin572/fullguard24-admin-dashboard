import React from "react";
import { Phone, Radio, Volume2, Mic, MicOff } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IQualifiedResponder } from "@/types";

interface DirectCallModalProps {
  open: boolean;
  onClose: () => void;
  responder: IQualifiedResponder | null;
}

const DirectCallModal: React.FC<DirectCallModalProps> = ({
  open,
  onClose,
  responder,
}) => {
  const [isMuted, setIsMuted] = React.useState(false);

  if (!responder) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-md sm:max-w-md"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-hidden"
      title={
        <div className="flex items-center justify-between pt-3 px-5 border-b border-[#18233c] pb-3 pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-950/80 border border-cyan-600/80 flex items-center justify-center text-cyan-400 shrink-0">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Tactical Radio Dispatch Channel
              </h3>
              <p className="text-xs font-mono text-cyan-400 mt-0.5">
                Secure Channel: TAC-CH-04 • AES-256
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-4 text-center">
        {/* Officer Card */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-1.5">
          <div className="w-16 h-16 rounded-full bg-[#182747] border-2 border-cyan-400 mx-auto flex items-center justify-center text-cyan-400 font-bold text-lg shadow-lg shadow-cyan-950/50">
            {responder.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <h4 className="text-base font-bold text-white pt-1">
            {responder.name}
          </h4>
          <p className="text-xs text-slate-400">
            {responder.designation} • {responder.assignedPost}
          </p>
          <p className="text-xs font-mono text-cyan-400 font-semibold">
            {responder.phone}
          </p>
        </div>

        {/* Audio Wave Simulation */}
        <div className="bg-[#070e1e] border border-cyan-900/60 rounded-xl p-4 flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center gap-1.5 h-8">
            <span className="w-1 bg-cyan-400 rounded-full h-3 animate-pulse" />
            <span className="w-1 bg-cyan-400 rounded-full h-6 animate-pulse delay-75" />
            <span className="w-1 bg-cyan-400 rounded-full h-8 animate-pulse delay-150" />
            <span className="w-1 bg-cyan-400 rounded-full h-5 animate-pulse delay-200" />
            <span className="w-1 bg-cyan-400 rounded-full h-7 animate-pulse delay-100" />
            <span className="w-1 bg-cyan-400 rounded-full h-4 animate-pulse delay-300" />
            <span className="w-1 bg-cyan-400 rounded-full h-2 animate-pulse" />
          </div>
          <span className="text-[11px] font-mono text-emerald-400 font-bold tracking-wider uppercase flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5" /> Direct Audio Stream Connected
          </span>
        </div>

        {/* Call Controls */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsMuted(!isMuted)}
            className={`border-[#1f2e4d] text-xs h-9 px-4 gap-2 ${isMuted
              ? "bg-amber-950/80 text-amber-400 border-amber-800"
              : "bg-[#0b1426] text-slate-200 hover:text-white"
              }`}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {isMuted ? "Muted" : "Mute Mic"}
          </Button>

          <Button
            type="button"
            onClick={onClose}
            className="bg-red-600 hover:bg-red-500 text-white text-xs h-9 px-5 font-bold gap-2 shadow-md shadow-red-950/50"
          >
            <Phone className="w-4 h-4 rotate-[135deg]" />
            End Call
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default DirectCallModal;

