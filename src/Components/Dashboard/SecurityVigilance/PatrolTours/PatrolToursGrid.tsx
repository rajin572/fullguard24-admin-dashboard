import React from "react";
import { IPatrolTourItem } from "@/types";

interface PatrolToursGridProps {
  tours: IPatrolTourItem[];
  onSelectTour: (tour: IPatrolTourItem) => void;
}

const PatrolToursGrid: React.FC<PatrolToursGridProps> = ({
  tours,
  onSelectTour,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tours.map((tour) => {
        const isInProgress = tour.status === "IN PROGRESS";
        return (
          <div
            key={tour._id}
            onClick={() => onSelectTour(tour)}
            className="cursor-pointer bg-[#070e1e] border border-[#18233c] hover:border-cyan-800/60 transition-all rounded-xl p-5 flex flex-col justify-between group shadow-sm hover:shadow-cyan-950/20"
          >
            <div>
              {/* Header row */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-cyan-400">
                  {tour.tourCode}
                </span>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${
                    isInProgress
                      ? "text-teal-400 bg-teal-500/10 border border-teal-500/30"
                      : "text-rose-400 bg-rose-500/10 border border-rose-500/30"
                  }`}
                >
                  {tour.status}
                </span>
              </div>

              {/* Title & subtitle */}
              <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                {tour.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {tour.site} • {tour.assignedGuard}
              </p>
            </div>

            {/* Progress section */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400 text-xs">
                  Checkpoints: {tour.checkpointsScanned} of {tour.totalCheckpoints} Scanned
                </span>
                <span className="text-cyan-400 font-bold font-mono">
                  {tour.completionPercentage}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[#0b1329] border border-[#18233c] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-500 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                  style={{ width: `${tour.completionPercentage}%` }}
                />
              </div>

              {/* Footer times */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono mt-3 pt-2">
                <span>Start: {tour.startTime}</span>
                <span>Expected: {tour.expectedTime}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PatrolToursGrid;

