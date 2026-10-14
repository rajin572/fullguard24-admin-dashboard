import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IOfficerDetail } from "@/types";
// import { useGetOfficerDetailsQuery } from "@/redux/features/commandCentre/commandCentreApi";
import OfficerOverviewTab from "./OfficerOverviewTab";
import OfficerQualificationsTab from "./OfficerQualificationsTab";
import OfficerDeviceTab from "./OfficerDeviceTab";
import OfficerPerformanceTab from "./OfficerPerformanceTab";

interface OfficerDetailModalProps {
  open: boolean;
  onClose: () => void;
  officer: IOfficerDetail;
  onOpenTranscript: () => void;
}

type TabType = "Overview" | "Qualifications" | "Device" | "Performance";

const OfficerDetailModal: React.FC<OfficerDetailModalProps> = ({
  open,
  onClose,
  officer,
  onOpenTranscript,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("Overview");

  // TODO: wire to useGetOfficerDetailsQuery once the endpoint exists.
  /*
  const { data: officerDetailsData } = useGetOfficerDetailsQuery(officer._id, {
    skip: !open || !officer._id,
    refetchOnMountOrArgChange: true,
  });
  const currentOfficer = officerDetailsData?.data || officer;
  */
  const currentOfficer = officer;

  const tabs: TabType[] = ["Overview", "Qualifications", "Device", "Performance"];

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-3xl sm:max-w-3xl"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-5">
          <div className="w-12 h-12 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-base shrink-0">
            JS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white tracking-tight">
                {currentOfficer.name}
              </h3>
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2 py-0.5 rounded">
                {currentOfficer.officerCode}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {currentOfficer.designation} • {currentOfficer.siteName}
            </p>
            <p className="text-xs font-semibold text-cyan-400 mt-0.5">
              {currentOfficer.phone}
            </p>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-end px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <Button
            onClick={onClose}
            variant="outline"
            size="sm"
            className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-4"
          >
            Close View
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0b1426] border border-[#18233c] rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#101b33]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        {activeTab === "Overview" && <OfficerOverviewTab officer={currentOfficer} />}
        {activeTab === "Qualifications" && (
          <OfficerQualificationsTab
            officer={currentOfficer}
            onOpenTranscript={onOpenTranscript}
          />
        )}
        {activeTab === "Device" && (
          <OfficerDeviceTab device={currentOfficer.device} />
        )}
        {activeTab === "Performance" && (
          <OfficerPerformanceTab performance={currentOfficer.performance} />
        )}
      </div>
    </ReusableModal>
  );
};

export default OfficerDetailModal;
