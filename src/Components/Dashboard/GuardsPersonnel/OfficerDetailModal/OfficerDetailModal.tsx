import React, { useState } from "react";
import { Pencil, Phone } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { SF_BTN_CYAN_OUTLINE, SF_BTN_SECONDARY } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { useGetGuardQuery } from "@/redux/features/guard/guardApi";
import { IGuard } from "@/types";
import { guardName } from "@/utils/personName";
import GuardAvatar from "../GuardAvatar";
import OfficerOverviewTab from "./OfficerOverviewTab";
import OfficerQualificationsTab from "./OfficerQualificationsTab";
import OfficerDeviceTab from "./OfficerDeviceTab";
import OfficerPerformanceTab from "./OfficerPerformanceTab";
import { cn } from "@/lib/utils";

interface OfficerDetailModalProps {
  guardId: number;
  onClose: () => void;
  onEdit: (guard: IGuard) => void;
}

type TabKey = "overview" | "qualifications" | "device" | "performance";

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "qualifications", label: "Qualifications" },
  { key: "device", label: "Device" },
  { key: "performance", label: "Performance" },
];

const OfficerDetailModal: React.FC<OfficerDetailModalProps> = ({ guardId, onClose, onEdit }) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const { data, isError } = useGetGuardQuery(guardId, { refetchOnMountOrArgChange: true });
  const guard = data?.data;

  return (
    <ReusableModal
      open
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-3xl sm:max-w-3xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        guard ? (
          <div className="flex items-center gap-3.5 pt-4 px-5">
            <GuardAvatar
              name={guardName(guard)}
              avatar={guard.user?.avatar}
              className="size-12 border border-[#233863]"
              fallbackClassName="bg-[#182747] text-base text-cyan-400"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">{guardName(guard)}</h3>
                {guard.guard_emp_id && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800 font-mono">
                    {guard.guard_emp_id}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{guard.operational_role ?? "No operational role"}</p>
              {guard.user?.phone && (
                <a
                  href={`tel:${guard.user.phone}`}
                  className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 mt-0.5 font-mono font-medium transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  {guard.user.phone}
                </a>
              )}
            </div>
          </div>
        ) : (
          <h3 className="pt-5 px-5 text-base font-bold text-white">Officer Profile</h3>
        )
      }
      footer={
        <div className="w-full flex items-center justify-end gap-2 px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          {guard && (
            <Button type="button" onClick={() => onEdit(guard)} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1.5")}>
              <Pencil className="size-3" />
              Edit Info
            </Button>
          )}
          <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
            Close View
          </Button>
        </div>
      }
    >
      {guard ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#18233c] pb-3">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  activeTab === tab.key
                    ? "bg-[#00b4d8] text-[#070e1e] shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-[#10192e]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "overview" && <OfficerOverviewTab guard={guard} />}
          {activeTab === "qualifications" && <OfficerQualificationsTab guard={guard} />}
          {activeTab === "device" && <OfficerDeviceTab guard={guard} />}
          {activeTab === "performance" && <OfficerPerformanceTab />}
        </div>
      ) : (
        <div className="flex justify-center py-20">
          {isError ? <p className="text-sm text-slate-300">Could not load this officer. Close and try again.</p> : <SpinLoader />}
        </div>
      )}
    </ReusableModal>
  );
};

export default OfficerDetailModal;
