import { useState } from "react";
import SitesFleetHeader from "@/Components/Dashboard/SitesFleet/SitesFleetHeader";
import SitesFleetFilterBar from "@/Components/Dashboard/SitesFleet/SitesFleetFilterBar";
import SitesFleetTable from "@/Components/Dashboard/SitesFleet/SitesFleetTable";
import SiteDrillDownModal from "@/Components/Dashboard/SitesFleet/SiteDrillDownModal/SiteDrillDownModal";
import OfficerDetailModal from "@/Components/Dashboard/SitesFleet/OfficerDetailModal/OfficerDetailModal";
import OfficerTranscriptModal from "@/Components/Dashboard/SitesFleet/OfficerTranscriptModal/OfficerTranscriptModal";
import { DUMMY_SITES_FLEET } from "@/Components/Dashboard/SitesFleet/mockData";
import { ISiteItem, ISiteGuardItem } from "@/types";
// import { useGetSitesFleetListQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

const SitesFleetPage = () => {
  // Search and filter states (UI controlled per §2.8)
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTier, setSelectedTier] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal states
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>("site-1");
  const [isSiteModalOpen, setIsSiteModalOpen] = useState(false);

  const [selectedOfficerId, setSelectedOfficerId] = useState<string | null>("off-1");
  const [isOfficerModalOpen, setIsOfficerModalOpen] = useState(false);

  const [isTranscriptModalOpen, setIsTranscriptModalOpen] = useState(false);

  // Verified integration hook prepared for real API
  // TODO: wire to useGetSitesFleetListQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetSitesFleetListQuery(
    {
      page: currentPage,
      limit: 10,
      searchParams: searchTerm.length > 0 ? searchTerm : undefined,
      tier: selectedTier !== "all" ? selectedTier : undefined,
      status: selectedStatus !== "all" ? selectedStatus : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const sites = apiData?.data?.data ?? DUMMY_SITES_FLEET;
  const total = apiData?.data?.meta?.total ?? DUMMY_SITES_FLEET.length;
  */

  // Design-only fallback:
  const sites = DUMMY_SITES_FLEET;
  const total = DUMMY_SITES_FLEET.length;

  const handleDrillDown = (site: ISiteItem) => {
    setSelectedSiteId(site._id);
    setIsSiteModalOpen(true);
  };

  const handleSelectGuard = (guard: ISiteGuardItem) => {
    setSelectedOfficerId(guard.officerId);
    setIsOfficerModalOpen(true);
  };

  const handleViewOfficerDetails = (officerId: string) => {
    setSelectedOfficerId(officerId);
    setIsOfficerModalOpen(true);
  };

  const handleOpenTranscript = () => {
    setIsTranscriptModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-5">
      {/* Page Header */}
      <SitesFleetHeader totalSites={total} />

      {/* Filter and Search Bar */}
      <SitesFleetFilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedTier={selectedTier}
        setSelectedTier={setSelectedTier}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />

      {/* Sites & Fleet Table */}
      <SitesFleetTable
        data={sites}
        onDrillDown={handleDrillDown}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={10}
        total={total}
      />

      {/* Site Drill Down Modal (6 Tabs) */}
      <SiteDrillDownModal
        open={isSiteModalOpen}
        onClose={() => setIsSiteModalOpen(false)}
        siteId={selectedSiteId}
        onSelectGuard={handleSelectGuard}
        onViewOfficerDetails={handleViewOfficerDetails}
      />

      {/* Officer Detail Modal (4 Tabs) */}
      <OfficerDetailModal
        open={isOfficerModalOpen}
        onClose={() => setIsOfficerModalOpen(false)}
        officerId={selectedOfficerId}
        onOpenTranscript={handleOpenTranscript}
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

