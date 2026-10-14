import React, { useState } from "react";
import { Phone } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import OfficerOverviewTab from "./OfficerOverviewTab";
import OfficerQualificationsTab from "./OfficerQualificationsTab";
import OfficerDeviceTab from "./OfficerDeviceTab";
import OfficerPerformanceTab from "./OfficerPerformanceTab";
import { ISiteOfficerDetail } from "@/types";
import { DUMMY_OFFICER_DETAILS } from "../mockData";
// import { useGetOfficerDetailQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface OfficerDetailModalProps {
  open: boolean;
  onClose: () => void;
  officerId: string | null;
  onOpenTranscript: () => void;
}

type TabKey = "overview" | "qualifications" | "device" | "performance";

const OfficerDetailModal: React.FC<OfficerDetailModalProps> = ({
  open,
  onClose,
  officerId,
  onOpenTranscript,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  // Verified integration hook prepared for real API
  // TODO: wire to useGetOfficerDetailQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetOfficerDetailQuery(officerId ?? "", {
    skip: !open || !officerId,
    refetchOnMountOrArgChange: true,
  });
  const officer = apiData?.data;
  */

  // Design-only fallback:
  const officer: ISiteOfficerDetail =
    officerId && DUMMY_OFFICER_DETAILS[officerId]
      ? DUMMY_OFFICER_DETAILS[officerId]
      : DUMMY_OFFICER_DETAILS["off-1"];

  if (!officer) return null;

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
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        <div className="flex items-center gap-3.5 pt-3 px-5">
          <div className="w-12 h-12 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-base shrink-0">
            {officer.initials}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white tracking-tight">
                {officer.name}
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800">
                {officer.badge}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-0.5">
              {officer.role} • {officer.site}
            </p>

            <a
              href={`tel:${officer.phone}`}
              className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 mt-0.5 font-mono font-medium transition-colors"
            >
              <Phone className="w-3 h-3" />
              {officer.phone}
            </a>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-end px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <Button
            onClick={onClose}
            variant="outline"
            size="sm"
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-4"
          >
            Close View
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0b1426] border border-[#18233c] rounded-xl">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                type="button"
                className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "text-slate-400 hover:text-white hover:bg-[#101b33]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        {activeTab === "overview" && <OfficerOverviewTab officer={officer} />}
        {activeTab === "qualifications" && (
          <OfficerQualificationsTab
            officer={officer}
            onOpenTranscript={onOpenTranscript}
          />
        )}
        {activeTab === "device" && <OfficerDeviceTab officer={officer} />}
        {activeTab === "performance" && (
          <OfficerPerformanceTab officer={officer} />
        )}
      </div>
    </ReusableModal>
  );
};

export default OfficerDetailModal;

