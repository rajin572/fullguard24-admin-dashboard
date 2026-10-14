import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { ISiteDetails, IGuardDeployed } from "@/types";
// import { useGetSiteDetailsQuery } from "@/redux/features/commandCentre/commandCentreApi";
import SiteOverviewTab from "./SiteOverviewTab";
import SiteGuardsTab from "./SiteGuardsTab";
import SiteQualificationsTab from "./SiteQualificationsTab";
import SiteIncidentsTab from "./SiteIncidentsTab";
import SiteStandingOrdersTab from "./SiteStandingOrdersTab";
import SiteContractTab from "./SiteContractTab";

interface SiteDrillDownModalProps {
  open: boolean;
  onClose: () => void;
  site: ISiteDetails;
  onSelectGuard: (guard: IGuardDeployed) => void;
  onViewOfficerDetails: (officerId: string) => void;
}

type TabType =
  | "Overview"
  | "Guards"
  | "Qualifications"
  | "Incidents"
  | "Standing Orders"
  | "Contract";

const SiteDrillDownModal: React.FC<SiteDrillDownModalProps> = ({
  open,
  onClose,
  site,
  onSelectGuard,
  onViewOfficerDetails,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("Overview");

  // TODO: wire to useGetSiteDetailsQuery once the endpoint exists.
  /*
  const { data: siteDetailsData, isFetching } = useGetSiteDetailsQuery(site._id, {
    skip: !open || !site._id,
    refetchOnMountOrArgChange: true,
  });
  const currentSite = siteDetailsData?.data || site;
  */
  const currentSite = site;

  const tabs: TabType[] = [
    "Overview",
    "Guards",
    "Qualifications",
    "Incidents",
    "Standing Orders",
    "Contract",
  ];

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-4xl sm:max-w-4xl"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        <div className="space-y-1.5 pt-4 px-5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2 py-0.5 rounded">
              {currentSite.packageType}
            </span>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/80 px-2 py-0.5 rounded">
              {currentSite.contractStatus}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {currentSite.name}
          </h3>
          <p className="text-xs text-slate-400 font-normal">
            {currentSite.address}
          </p>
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
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0b1426] border border-[#18233c] rounded-xl">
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
        {activeTab === "Overview" && <SiteOverviewTab site={currentSite} />}
        {activeTab === "Guards" && (
          <SiteGuardsTab
            guards={currentSite.guards}
            siteName={currentSite.name}
            onSelectGuard={onSelectGuard}
          />
        )}
        {activeTab === "Qualifications" && (
          <SiteQualificationsTab
            site={currentSite}
            onViewOfficerDetails={onViewOfficerDetails}
          />
        )}
        {activeTab === "Incidents" && <SiteIncidentsTab site={currentSite} />}
        {activeTab === "Standing Orders" && (
          <SiteStandingOrdersTab site={currentSite} />
        )}
        {activeTab === "Contract" && (
          <SiteContractTab contract={currentSite.contract} />
        )}
      </div>
    </ReusableModal>
  );
};

export default SiteDrillDownModal;
