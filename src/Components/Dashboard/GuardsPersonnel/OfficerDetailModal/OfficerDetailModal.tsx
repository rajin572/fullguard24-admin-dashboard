import React, { useState } from "react";
import { Phone } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import OfficerOverviewTab from "./OfficerOverviewTab";
import OfficerQualificationsTab from "./OfficerQualificationsTab";
import OfficerDeviceTab from "./OfficerDeviceTab";
import OfficerPerformanceTab from "./OfficerPerformanceTab";
import { IGuardOfficer } from "@/types";
// import { useGetGuardDetailQuery } from "@/redux/features/guardsPersonnel/guardsPersonnelApi";

interface OfficerDetailModalProps {
  open: boolean;
  onClose: () => void;
  officer: IGuardOfficer | null;
  onOpenTranscript: () => void;
}

type TabKey = "overview" | "qualifications" | "device" | "performance";

const OfficerDetailModal: React.FC<OfficerDetailModalProps> = ({
  open,
  onClose,
  officer,
  onOpenTranscript,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  // Verified integration hook prepared for real API
  // TODO: wire to useGetGuardDetailQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetGuardDetailQuery(officer?._id ?? "", {
    skip: !open || !officer?._id,
    refetchOnMountOrArgChange: true,
  });
  const currentOfficer = apiData?.data ?? officer;
  */
  const currentOfficer = officer;

  if (!currentOfficer) return null;

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "qualifications", label: "Qualifications" },
    { key: "device", label: "Device" },
    { key: "performance", label: "Performance" },
  ];

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-3xl sm:max-w-3xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-5">
          <div className="w-12 h-12 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-base shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            {currentOfficer.initials}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">
                {currentOfficer.name}
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800 font-mono">
                {currentOfficer.employeeId}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-0.5">
              {currentOfficer.role} • {currentOfficer.site}
            </p>

            <a
              href={`tel:${currentOfficer.phone}`}
              className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 mt-0.5 font-mono font-medium transition-colors"
            >
              <Phone className="w-3 h-3" />
              {currentOfficer.phone}
            </a>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-end px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            size="sm"
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-4 rounded-lg"
          >
            Close View
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-2 border-b border-[#18233c] pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-[#00b4d8] text-[#070e1e] shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#10192e]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <OfficerOverviewTab officer={currentOfficer} />
        )}
        {activeTab === "qualifications" && (
          <OfficerQualificationsTab
            officer={currentOfficer}
            onOpenTranscript={onOpenTranscript}
          />
        )}
        {activeTab === "device" && (
          <OfficerDeviceTab officer={currentOfficer} />
        )}
        {activeTab === "performance" && (
          <OfficerPerformanceTab officer={currentOfficer} />
        )}
      </div>
    </ReusableModal>
  );
};

export default OfficerDetailModal;

