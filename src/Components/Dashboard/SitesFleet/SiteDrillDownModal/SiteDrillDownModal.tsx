import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import SiteOverviewTab from "./SiteOverviewTab";
import SiteGuardsTab from "./SiteGuardsTab";
import SiteQualificationsTab from "./SiteQualificationsTab";
import SiteIncidentsTab from "./SiteIncidentsTab";
import SiteStandingOrdersTab from "./SiteStandingOrdersTab";
import SiteContractTab from "./SiteContractTab";
import { ISiteDetail, ISiteGuardItem } from "@/types";
import { DUMMY_SITE_DETAILS } from "../mockData";
// import { useGetSiteDetailQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface SiteDrillDownModalProps {
  open: boolean;
  onClose: () => void;
  siteId: string | null;
  onSelectGuard: (guard: ISiteGuardItem) => void;
  onViewOfficerDetails: (officerId: string) => void;
}

type TabKey =
  | "overview"
  | "guards"
  | "qualifications"
  | "incidents"
  | "standing-orders"
  | "contract";

const SiteDrillDownModal: React.FC<SiteDrillDownModalProps> = ({
  open,
  onClose,
  siteId,
  onSelectGuard,
  onViewOfficerDetails,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  // Verified integration hook prepared for real API
  // TODO: wire to useGetSiteDetailQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetSiteDetailQuery(siteId ?? "", {
    skip: !open || !siteId,
    refetchOnMountOrArgChange: true,
  });
  const site = apiData?.data;
  */

  // Design-only fallback:
  const site: ISiteDetail =
    siteId && DUMMY_SITE_DETAILS[siteId]
      ? DUMMY_SITE_DETAILS[siteId]
      : DUMMY_SITE_DETAILS["site-1"];

  if (!site) return null;

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "guards", label: "Guards" },
    { key: "qualifications", label: "Qualifications" },
    { key: "incidents", label: "Incidents" },
    { key: "standing-orders", label: "Standing Orders" },
    { key: "contract", label: "Contract" },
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
            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2 py-0.5 rounded uppercase">
              {site.tier} PACKAGE
            </span>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/80 px-2 py-0.5 rounded uppercase">
              CONTRACT {site.contractStatus}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {site.name}
          </h3>
          <p className="text-xs text-slate-400 font-normal">
            {site.address}
          </p>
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
        <div className="flex items-center gap-1.5 p-1 bg-[#0b1426] border border-[#18233c] rounded-xl overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                type="button"
                className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-all shrink-0 ${isActive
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
        {activeTab === "overview" && <SiteOverviewTab site={site} />}
        {activeTab === "guards" && (
          <SiteGuardsTab
            guards={site.guards}
            siteName={site.name}
            onSelectGuard={onSelectGuard}
          />
        )}
        {activeTab === "qualifications" && (
          <SiteQualificationsTab
            site={site}
            onViewOfficerDetails={onViewOfficerDetails}
          />
        )}
        {activeTab === "incidents" && <SiteIncidentsTab site={site} />}
        {activeTab === "standing-orders" && (
          <SiteStandingOrdersTab site={site} />
        )}
        {activeTab === "contract" && <SiteContractTab contract={site.contract} />}
      </div>
    </ReusableModal>
  );
};

export default SiteDrillDownModal;

