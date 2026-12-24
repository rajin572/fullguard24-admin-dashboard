import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { useGetCommunityQuery } from "@/redux/features/sitesFleet/sitesFleetApi";
import { ICommunityListItem } from "@/types";
import SiteOverviewTab from "./SiteOverviewTab";
import SiteGuardsTab from "./SiteGuardsTab";
import SiteIncidentsTab from "./SiteIncidentsTab";
import SiteStandingOrdersTab from "./SiteStandingOrdersTab";
import SiteContractTab from "./SiteContractTab";
import { SfTabNav } from "../shared/SitesFleetShared";
import { parseApiDate } from "@/utils/dateFormet";
import {
  SF_BADGE_AMBER,
  SF_BADGE_CYAN,
  SF_BADGE_EMERALD,
  SF_BADGE_RED,
  SF_BTN_SECONDARY,
  SF_DIVIDER,
  SF_MODAL,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteDrillDownModalProps {
  site: ICommunityListItem;
  onClose: () => void;
}

type TabKey = "overview" | "guards" | "incidents" | "standing-orders" | "contract";

const TABS: { value: TabKey; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "guards", label: "Guards" },
  { value: "incidents", label: "Incidents" },
  { value: "standing-orders", label: "Standing Orders" },
  { value: "contract", label: "Contract" },
];

// Data-heavy tabs render in the wider frame (per design)
const WIDE_TABS: TabKey[] = ["incidents", "standing-orders"];

// The API has no contract status, so it is worked out from the contract dates.
const contractStatus = (start: string | null, end: string | null) => {
  if (!start || !end) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parseApiDate(start) > today) return { label: "Pending", badge: SF_BADGE_AMBER };
  if (parseApiDate(end) < today) return { label: "Expired", badge: SF_BADGE_RED };
  return { label: "Active", badge: SF_BADGE_EMERALD };
};

const SiteDrillDownModal: React.FC<SiteDrillDownModalProps> = ({ site, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const { data, isError } = useGetCommunityQuery(site.id, { refetchOnMountOrArgChange: true });
  const community = data?.data;
  const status = community && contractStatus(community.contract_start, community.contract_end);
  const address = [community?.street_address, community?.city, community?.parish].filter(Boolean).join(", ");

  const isWide = WIDE_TABS.includes(activeTab);

  return (
    <ReusableModal
      open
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
          <div className="flex flex-wrap items-center gap-2 min-h-5">
            {community?.subscription_tier && <span className={SF_BADGE_CYAN}>{community.subscription_tier}</span>}
            {status && <span className={status.badge}>Contract {status.label}</span>}
          </div>
          <h3 className="text-lg font-semibold text-white mt-3 leading-tight">{community?.name ?? site.name}</h3>
          <p className="text-sm text-slate-300 mt-1.5">{address}</p>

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
      {community ? (
        <>
          {activeTab === "overview" && <SiteOverviewTab community={community} />}
          {activeTab === "guards" && <SiteGuardsTab community={community} />}
          {activeTab === "incidents" && <SiteIncidentsTab communityId={community.id} />}
          {activeTab === "standing-orders" && <SiteStandingOrdersTab community={community} />}
          {activeTab === "contract" && <SiteContractTab community={community} />}
        </>
      ) : (
        <div className="flex justify-center py-20">
          {isError ? <p className="text-sm text-slate-300">Could not load this community. Close and try again.</p> : <SpinLoader />}
        </div>
      )}
    </ReusableModal>
  );
};

export default SiteDrillDownModal;
