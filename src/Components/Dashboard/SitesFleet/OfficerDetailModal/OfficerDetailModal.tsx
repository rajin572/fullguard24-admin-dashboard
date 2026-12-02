import React, { useEffect, useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import OfficerOverviewTab from "./OfficerOverviewTab";
import OfficerQualificationsTab from "./OfficerQualificationsTab";
import OfficerDeviceTab from "./OfficerDeviceTab";
import OfficerPerformanceTab from "./OfficerPerformanceTab";
import { OfficerAvatar, SfTabNav } from "../shared/SitesFleetShared";
import { SF_MODAL, SF_BTN_SECONDARY, SF_DIVIDER, SF_TEXT_CYAN } from "../sitesFleetStyles";
import { ISiteOfficerDetail } from "@/types";
import { DUMMY_OFFICER_DETAILS } from "../mockData";
import { cn } from "@/lib/utils";
// import { useGetOfficerDetailQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface OfficerDetailModalProps {
  open: boolean;
  onClose: () => void;
  officerId: string | null;
  onOpenTranscript: () => void;
}

type TabKey = "overview" | "qualifications" | "device" | "performance";

const TABS: { value: TabKey; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "qualifications", label: "Qualifications" },
  { value: "device", label: "Device" },
  { value: "performance", label: "Performance" },
];

const OfficerDetailModal: React.FC<OfficerDetailModalProps> = ({
  open,
  onClose,
  officerId,
  onOpenTranscript,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  useEffect(() => {
    if (open) setActiveTab("overview");
  }, [open, officerId]);

  // TODO: wire to useGetOfficerDetailQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetOfficerDetailQuery(officerId ?? "", {
    skip: !open || !officerId,
    refetchOnMountOrArgChange: true,
  });
  const officer = apiData?.data;
  if (isFetching || !officer) return null;
  */

  // Design-only fallback:
  const officer: ISiteOfficerDetail | undefined = officerId ? DUMMY_OFFICER_DETAILS[officerId] : undefined;

  if (!officer) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth={cn(
        "max-w-[calc(100%-2rem)]",
        activeTab === "qualifications" ? "sm:max-w-[682px]" : "sm:max-w-[671px]"
      )}
      className={cn(SF_MODAL, "max-h-[92vh]")}
      headerClassName="gap-0 text-left"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-7 right-7 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-5 sm:px-6 py-4"
      footerClassName="px-5 sm:px-6 pb-5 pt-0"
      title={
        <div className="px-5 sm:px-6 pt-7">
          <div className="flex items-center gap-3.5 pr-8">
            <OfficerAvatar
              initials={officer.initials}
              avatarUrl={officer.avatarUrl}
              size="lg"
              ring
              toneIndex={0}
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-lg font-semibold text-white leading-tight">{officer.name}</h3>
                <span
                  className={cn(
                    "text-[11px] font-semibold px-1.5 py-0.5 rounded border border-[#0d465c]",
                    SF_TEXT_CYAN
                  )}
                >
                  {officer.badge}
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1">
                {officer.role} • {officer.site}
              </p>
              <a
                href={`tel:${officer.phone.replace(/[^\d+]/g, "")}`}
                className={cn("inline-block font-mono text-xs font-semibold mt-1.5 hover:underline", SF_TEXT_CYAN)}
              >
                {officer.phone}
              </a>
            </div>
          </div>

          <SfTabNav
            className="mt-5"
            options={TABS}
            value={activeTab}
            onChange={(v) => setActiveTab(v as TabKey)}
          />
        </div>
      }
      footer={
        <div className={cn("w-full flex justify-end border-t pt-3", SF_DIVIDER)}>
          <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
            Close View
          </Button>
        </div>
      }
    >
      {activeTab === "overview" && <OfficerOverviewTab officer={officer} />}
      {activeTab === "qualifications" && (
        <OfficerQualificationsTab officer={officer} onOpenTranscript={onOpenTranscript} />
      )}
      {activeTab === "device" && <OfficerDeviceTab officer={officer} />}
      {activeTab === "performance" && <OfficerPerformanceTab officer={officer} />}
    </ReusableModal>
  );
};

export default OfficerDetailModal;
