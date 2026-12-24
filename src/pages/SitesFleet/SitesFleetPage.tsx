import { useMemo, useState } from "react";
import SitesFleetHeader from "@/Components/Dashboard/SitesFleet/SitesFleetHeader";
import SitesFleetFilterBar from "@/Components/Dashboard/SitesFleet/SitesFleetFilterBar";
import SitesFleetTable from "@/Components/Dashboard/SitesFleet/SitesFleetTable";
import SiteDrillDownModal from "@/Components/Dashboard/SitesFleet/SiteDrillDownModal/SiteDrillDownModal";
import AddSiteCommunityModal from "@/Components/Dashboard/SitesFleet/AddSiteCommunityModal/AddSiteCommunityModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { ICommunityListItem } from "@/types";
import { useDeleteCommunityMutation, useGetCommunitiesQuery } from "@/redux/features/sitesFleet/sitesFleetApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const PAGE_LIMIT = 10;

const SitesFleetPage = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  /** "new" = create, a number = edit that community. */
  const [formTarget, setFormTarget] = useState<"new" | number | null>(null);
  const [drillDownSite, setDrillDownSite] = useState<ICommunityListItem | null>(null);
  const [siteToDelete, setSiteToDelete] = useState<ICommunityListItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading, isError } = useGetCommunitiesQuery(undefined, { refetchOnMountOrArgChange: true });
  const [deleteCommunity] = useDeleteCommunityMutation();

  const communities = useMemo(() => data?.data ?? [], [data]);
  // The endpoint returns every community at once, so search and paging happen here.
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return communities;
    return communities.filter((c) =>
      [c.name, ...(c.phases ?? []), ...(c.active_gatehouses ?? [])].some((text) => text.toLowerCase().includes(term))
    );
  }, [communities, search]);
  const page = Math.min(currentPage, Math.max(1, Math.ceil(filtered.length / PAGE_LIMIT)));

  const handleDelete = async (site: ICommunityListItem) => {
    setIsDeleting(true);
    const res = await tryCatchWrapper(
      deleteCommunity,
      { params: { id: site.id } },
      { toastLoadingMessage: "Deleting community..." }
    );
    setIsDeleting(false);
    if (res?.success) setSiteToDelete(null);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:px-[26px] lg:py-7 space-y-5">
      <SitesFleetHeader totalSites={communities.length} />

      <SitesFleetFilterBar
        setSearch={setSearch}
        setCurrentPage={setCurrentPage}
        onAddClient={() => setFormTarget("new")}
      />

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      ) : isError ? (
        <p className="py-20 text-center text-sm text-slate-300">Could not load communities. Please refresh the page.</p>
      ) : (
        <SitesFleetTable
          data={filtered.slice((page - 1) * PAGE_LIMIT, page * PAGE_LIMIT)}
          onDrillDown={setDrillDownSite}
          onEdit={(site) => setFormTarget(site.id)}
          onDelete={setSiteToDelete}
          currentPage={page}
          setCurrentPage={setCurrentPage}
          limit={PAGE_LIMIT}
          total={filtered.length}
        />
      )}

      {formTarget !== null && (
        <AddSiteCommunityModal
          key={formTarget}
          onClose={() => setFormTarget(null)}
          communityId={formTarget === "new" ? undefined : formTarget}
        />
      )}

      {drillDownSite && (
        <SiteDrillDownModal key={drillDownSite.id} site={drillDownSite} onClose={() => setDrillDownSite(null)} />
      )}

      <ConfirmModal<ICommunityListItem>
        open={!!siteToDelete}
        onCancel={() => setSiteToDelete(null)}
        currentRecord={siteToDelete}
        onConfirm={handleDelete}
        title="Delete Community"
        description={`Delete ${siteToDelete?.name ?? "this community"}? This cannot be undone.`}
        confirmText="Delete"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default SitesFleetPage;
