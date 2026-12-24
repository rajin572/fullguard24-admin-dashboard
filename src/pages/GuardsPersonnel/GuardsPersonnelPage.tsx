import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IGuard } from "@/types";
import GuardsHeader from "@/Components/Dashboard/GuardsPersonnel/GuardsHeader";
import GuardsFilters from "@/Components/Dashboard/GuardsPersonnel/GuardsFilters";
import GuardsTable from "@/Components/Dashboard/GuardsPersonnel/GuardsTable";
import OfficerFormModal from "@/Components/Dashboard/GuardsPersonnel/OfficerFormModal";
import OfficerDetailModal from "@/Components/Dashboard/GuardsPersonnel/OfficerDetailModal/OfficerDetailModal";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";

const PAGE_LIMIT = 10;

const GuardsPersonnelPage = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isEnrolOpen, setIsEnrolOpen] = useState(false);
  const [profileId, setProfileId] = useState<number | null>(null);
  const [editing, setEditing] = useState<IGuard | null>(null);

  const { data, isFetching, isError } = useGetGuardsQuery(
    { page: currentPage, per_page: PAGE_LIMIT, search: search.trim() || undefined },
    { refetchOnMountOrArgChange: true }
  );
  const total = data?.data?.total ?? 0;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:px-[26px] lg:py-7 space-y-5">
      <GuardsHeader total={data?.data?.total} onEnrolOfficer={() => setIsEnrolOpen(true)} />

      <GuardsFilters setSearch={setSearch} setPage={setCurrentPage} />

      {isFetching ? (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      ) : isError ? (
        <p className="py-20 text-center text-sm text-slate-300">Could not load the officers. Please try again.</p>
      ) : (
        <GuardsTable
          data={data?.data?.data ?? []}
          onOpenProfile={setProfileId}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={PAGE_LIMIT}
          total={total}
        />
      )}

      {isEnrolOpen && <OfficerFormModal onClose={() => setIsEnrolOpen(false)} />}
      {editing && <OfficerFormModal guard={editing} onClose={() => setEditing(null)} />}
      {profileId !== null && !editing && (
        <OfficerDetailModal guardId={profileId} onClose={() => setProfileId(null)} onEdit={setEditing} />
      )}
    </div>
  );
};

export default GuardsPersonnelPage;
