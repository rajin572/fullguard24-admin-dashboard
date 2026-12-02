import { useMemo, useState } from "react";
import SitesFleetHeader from "@/Components/Dashboard/SitesFleet/SitesFleetHeader";
import SitesFleetFilterBar from "@/Components/Dashboard/SitesFleet/SitesFleetFilterBar";
import SitesFleetTable from "@/Components/Dashboard/SitesFleet/SitesFleetTable";
import SiteDrillDownModal from "@/Components/Dashboard/SitesFleet/SiteDrillDownModal/SiteDrillDownModal";
import OfficerDetailModal from "@/Components/Dashboard/SitesFleet/OfficerDetailModal/OfficerDetailModal";
import OfficerTranscriptModal from "@/Components/Dashboard/SitesFleet/OfficerTranscriptModal/OfficerTranscriptModal";
import AddSiteCommunityModal from "@/Components/Dashboard/SitesFleet/AddSiteCommunityModal/AddSiteCommunityModal";
import { DUMMY_SITES_FLEET } from "@/Components/Dashboard/SitesFleet/mockData";
import { ISiteItem, ISiteGuardItem } from "@/types";
// import { useGetSitesFleetListQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

const PAGE_LIMIT = 10;

const SitesFleetPage = () => {
  // Search / filter / pagination (sent as query params once the API is live)
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTier, setSelectedTier] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal states
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [isSiteModalOpen, setIsSiteModalOpen] = useState(false);
  const [selectedOfficerId, setSelectedOfficerId] = useState<string | null>(null);
  const [isOfficerModalOpen, setIsOfficerModalOpen] = useState(false);
  const [isTranscriptModalOpen, setIsTranscriptModalOpen] = useState(false);

  // TODO: wire to useGetSitesFleetListQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetSitesFleetListQuery(
    {
      page: currentPage,
      limit: PAGE_LIMIT,
      searchParams: searchTerm.length > 0 ? searchTerm : undefined,
      tier: selectedTier !== "all" ? selectedTier : undefined,
      status: selectedStatus !== "all" ? selectedStatus : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const sites = apiData?.data?.data ?? [];
  const total = apiData?.data?.meta?.total ?? 0;
  */

  // Design-only fallback: local list + client-side filtering (mirrors the API params above)
  const [localSites, setLocalSites] = useState<ISiteItem[]>(DUMMY_SITES_FLEET);
  const filteredSites = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return localSites.filter((site) => {
      const matchesSearch =
        !term ||
        site.name.toLowerCase().includes(term) ||
        site.address.toLowerCase().includes(term) ||
        site.headOfSecurity.toLowerCase().includes(term);
      const matchesTier = selectedTier === "all" || site.tier === selectedTier;
      const matchesStatus = selectedStatus === "all" || site.contractStatus === selectedStatus;
      return matchesSearch && matchesTier && matchesStatus;
    });
  }, [localSites, searchTerm, selectedTier, selectedStatus]);
  const total = filteredSites.length;
  const sites = filteredSites.slice((currentPage - 1) * PAGE_LIMIT, currentPage * PAGE_LIMIT);

  const handleDrillDown = (site: ISiteItem) => {
    setSelectedSiteId(site._id);
    setIsSiteModalOpen(true);
  };

  const openOfficer = (officerId: string) => {
    setSelectedOfficerId(officerId);
    setIsOfficerModalOpen(true);
  };

  const handleSelectGuard = (guard: ISiteGuardItem) => openOfficer(guard.officerId);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:px-[26px] lg:py-7 space-y-5">
      <SitesFleetHeader totalSites={localSites.length} />

      <SitesFleetFilterBar
        setSearchTerm={setSearchTerm}
        selectedTier={selectedTier}
        setSelectedTier={setSelectedTier}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        setCurrentPage={setCurrentPage}
        onAddClient={() => setIsAddClientOpen(true)}
      />

      <SitesFleetTable
        data={sites}
        onDrillDown={handleDrillDown}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={PAGE_LIMIT}
        total={total}
      />

      {/* Add New Community & Operational Site (6-step wizard) */}
      <AddSiteCommunityModal
        open={isAddClientOpen}
        onClose={() => setIsAddClientOpen(false)}
        onCreated={(site) => setLocalSites((prev) => [site, ...prev])}
      />

      {/* Site Drill Down Modal (6 tabs) */}
      <SiteDrillDownModal
        open={isSiteModalOpen}
        onClose={() => setIsSiteModalOpen(false)}
        siteId={selectedSiteId}
        siteSummary={localSites.find((s) => s._id === selectedSiteId)}
        onSelectGuard={handleSelectGuard}
        onViewOfficerDetails={openOfficer}
      />

      {/* Officer Detail Modal (4 tabs) */}
      <OfficerDetailModal
        open={isOfficerModalOpen}
        onClose={() => setIsOfficerModalOpen(false)}
        officerId={selectedOfficerId}
        onOpenTranscript={() => setIsTranscriptModalOpen(true)}
      />

      {/* Official Regulatory Training Transcript Modal */}
      <OfficerTranscriptModal
        open={isTranscriptModalOpen}
        onClose={() => setIsTranscriptModalOpen(false)}
        officerId={selectedOfficerId}
      />
    </div>
  );
};

export default SitesFleetPage;
