import React, { useEffect, useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import SiteOverviewTab from "./SiteOverviewTab";
import SiteGuardsTab from "./SiteGuardsTab";
import SiteQualificationsTab from "./SiteQualificationsTab";
import SiteIncidentsTab from "./SiteIncidentsTab";
import SiteStandingOrdersTab from "./SiteStandingOrdersTab";
import SiteContractTab from "./SiteContractTab";
import { SfTabNav } from "../shared/SitesFleetShared";
import { SF_MODAL, SF_BADGE_CYAN, SF_BTN_SECONDARY, SF_DIVIDER } from "../sitesFleetStyles";
import { ISiteDetail, ISiteGuardItem, ISiteItem } from "@/types";
import { DUMMY_SITE_DETAILS, buildSiteDetail } from "../mockData";
import { cn } from "@/lib/utils";
// import { useGetSiteDetailQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface SiteDrillDownModalProps {
  open: boolean;
  onClose: () => void;
  siteId: string | null;
  /** List row of the selected site (design-only fallback for rows without mock detail). */
  siteSummary?: ISiteItem;
  onSelectGuard: (guard: ISiteGuardItem) => void;
  onViewOfficerDetails: (officerId: string) => void;
}

type TabKey = "overview" | "guards" | "qualifications" | "incidents" | "standing-orders" | "contract";

const TABS: { value: TabKey; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "guards", label: "Guards" },
  { value: "qualifications", label: "Qualifications" },
  { value: "incidents", label: "Incidents" },
  { value: "standing-orders", label: "Standing Orders" },
  { value: "contract", label: "Contract" },
];

// Data-heavy tabs render in the wider frame (per design)
const WIDE_TABS: TabKey[] = ["qualifications", "incidents", "standing-orders"];

const SiteDrillDownModal: React.FC<SiteDrillDownModalProps> = ({
  open,
  onClose,
  siteId,
  siteSummary,
  onSelectGuard,
  onViewOfficerDetails,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  useEffect(() => {
    if (open) setActiveTab("overview");
  }, [open, siteId]);

  // TODO: wire to useGetSiteDetailQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetSiteDetailQuery(siteId ?? "", {
    skip: !open || !siteId,
    refetchOnMountOrArgChange: true,
  });
  const site = apiData?.data;
  if (isFetching || !site) return null;
  */

  // Design-only fallback:
  const site: ISiteDetail | undefined =
    (siteId && DUMMY_SITE_DETAILS[siteId]) || (siteSummary ? buildSiteDetail(siteSummary) : undefined);

  if (!site) return null;

  const isWide = WIDE_TABS.includes(activeTab);

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth={cn(
        "max-w-[calc(100%-2rem)]",
        isWide ? "sm:max-w-[1032px]" : "sm:max-w-[896px]"
      )}
      className={cn(SF_MODAL, "max-h-[92vh] transition-[max-width] duration-200")}
      headerClassName="gap-0 text-left"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-6 right-7 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-5 sm:px-[26px] py-5"
      footerClassName="px-5 sm:px-[26px] pb-5 pt-0"
      title={
        <div className="px-5 sm:px-[26px] pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className={SF_BADGE_CYAN}>{site.tier} Package</span>
            <span className="inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[#073b3e] text-[#01bf8e]">
              Contract {site.contractStatus}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-white mt-3 leading-tight">{site.name}</h3>
          <p className="text-sm text-slate-300 mt-1.5">{site.address}</p>

          <SfTabNav
            className="mt-4"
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
      {activeTab === "overview" && <SiteOverviewTab site={site} />}
      {activeTab === "guards" && (
        <SiteGuardsTab guards={site.guards} siteName={site.name} onSelectGuard={onSelectGuard} />
      )}
      {activeTab === "qualifications" && (
        <SiteQualificationsTab site={site} onViewOfficerDetails={onViewOfficerDetails} />
      )}
      {activeTab === "incidents" && <SiteIncidentsTab site={site} />}
      {activeTab === "standing-orders" && <SiteStandingOrdersTab site={site} />}
      {activeTab === "contract" && <SiteContractTab contract={site.contract} />}
    </ReusableModal>
  );
};

export default SiteDrillDownModal;
