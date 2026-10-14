import { useState } from "react";
import { Smartphone } from "lucide-react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { IGuardOfficer } from "@/types";
import GuardsHeader from "@/Components/Dashboard/GuardsPersonnel/GuardsHeader";
import GuardsFilters from "@/Components/Dashboard/GuardsPersonnel/GuardsFilters";
import EnrolOfficerModal from "@/Components/Dashboard/GuardsPersonnel/EnrolOfficerModal";
import OfficerDetailModal from "@/Components/Dashboard/GuardsPersonnel/OfficerDetailModal/OfficerDetailModal";
import OfficerTranscriptModal from "@/Components/Dashboard/GuardsPersonnel/OfficerTranscriptModal";
import { DUMMY_GUARDS } from "@/Components/Dashboard/GuardsPersonnel/mockData";
// import { useGetGuardsListQuery } from "@/redux/features/guardsPersonnel/guardsPersonnelApi";

const GuardsPersonnelPage = () => {
  const [search, setSearch] = useState("");
  void search;
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  // Modal states
  const [isEnrolOpen, setIsEnrolOpen] = useState(false);
  const [selectedOfficer, setSelectedOfficer] = useState<IGuardOfficer | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  // Verified integration hook prepared for real API
  // TODO: wire to useGetGuardsListQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetGuardsListQuery(
    {
      page: currentPage,
      limit,
      searchTerm: search.length > 0 ? search : undefined,
      role: roleFilter,
      status: statusFilter,
    },
    { refetchOnMountOrArgChange: true }
  );

  const guards = apiData?.data?.data ?? [];
  const total = apiData?.data?.meta?.total ?? 0;
  const activeCount = apiData?.data?.activeOnDutyCount ?? 6;
  */

  // Design-only fallback:
  const isFetching = false;
  const guards = DUMMY_GUARDS;
  const total = DUMMY_GUARDS.length;
  const activeCount = 6;

  const handleOpenProfile = (officer: IGuardOfficer) => {
    setSelectedOfficer(officer);
    setIsDetailOpen(true);
  };

  const columns: Column<IGuardOfficer>[] = [
    {
      header: "OFFICER PROFILE",
      accessorKey: "name",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-xs shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.15)]">
            {row.initials}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-tight">
                {row.name}
              </span>
              {row.isArmed && (
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-red-950/70 text-red-400 border border-red-800 tracking-wider">
                  ARMED
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              {row.employeeId}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "ASSIGNED SITE & POST",
      accessorKey: "site",
      render: (_, row) => (
        <div>
          <div className="text-xs font-bold text-white tracking-tight">
            {row.site}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {row.post}
          </div>
        </div>
      ),
    },
    {
      header: "ROLE",
      accessorKey: "role",
      render: (role) => (
        <span className="text-xs text-slate-300 font-medium">
          {role as string}
        </span>
      ),
    },
    {
      header: "DUTY STATUS",
      accessorKey: "dutyStatus",
      render: (_, row) => (
        <div>
          <span
            className={`text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono ${
              row.dutyStatus === "ON_DUTY"
                ? "bg-emerald-950/70 text-emerald-400 border border-emerald-800"
                : "bg-red-950/70 text-red-400 border border-red-800"
            }`}
          >
            {row.dutyStatus === "ON_DUTY" ? "ON DUTY" : "MISSING"}
          </span>
          <div className="text-[10px] text-slate-400 font-mono mt-1">
            {row.dutyTimeText}
          </div>
        </div>
      ),
    },
    {
      header: "PSRA LICENCE",
      accessorKey: "psraLicence",
      render: (_, row) => (
        <div>
          <div className="text-xs font-bold text-white font-mono">
            {row.psraLicence}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            Valid to: {row.psraValidUntil}
          </div>
        </div>
      ),
    },
    {
      header: "ISSUED HANDHELD",
      accessorKey: "handheldId",
      render: (_, row) => (
        <div className="flex items-start gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0 stroke-[2]" />
          <div>
            <div className="text-xs font-bold text-cyan-400 font-mono">
              {row.handheldId}
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {row.handheldBattery}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "SCORES",
      accessorKey: "patrolScore",
      render: (_, row) => (
        <div className="text-[11px] leading-relaxed">
          <div className="text-slate-200">
            Patrol: <span className="font-bold text-white font-mono">{row.patrolScore}%</span>
          </div>
          <div className="text-slate-200">
            Vigilance: <span className="font-bold text-white font-mono">{row.vigilanceScore}%</span>
          </div>
        </div>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          size="sm"
          onClick={() => handleOpenProfile(row)}
          className="bg-[#0b2545] hover:bg-[#133a69] border border-cyan-800/80 text-cyan-400 hover:text-cyan-300 font-semibold text-xs h-7 px-3.5 rounded-lg shadow-sm transition-all"
        >
          Profile
        </Button>
      ),
    },
  ];

  return (
    <PageWraper>
      <div className="space-y-4">
        {/* Header */}
        <GuardsHeader
          activeCount={activeCount}
          onEnrolOfficer={() => setIsEnrolOpen(true)}
        />

        {/* Filters */}
        <GuardsFilters
          setSearch={setSearch}
          roleFilter={roleFilter}
          setRoleFilter={setRoleFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          setPage={setCurrentPage}
        />

        {/* Main Table */}
        {isFetching ? (
          <div className="py-24 flex justify-center items-center">
            <SpinLoader />
          </div>
        ) : (
          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl overflow-hidden shadow-sm">
            <ReusableTable<IGuardOfficer>
              data={guards}
              columns={columns}
              pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              limit={limit}
              total={total}
            />
          </div>
        )}

        {/* Enrol Officer Modal (Guards & Personnel-1.png) */}
        <EnrolOfficerModal
          open={isEnrolOpen}
          onClose={() => setIsEnrolOpen(false)}
        />

        {/* Officer Detail Modal with 4 Tabs (Guards & Personnel-2, 3, 5, 6.png) */}
        <OfficerDetailModal
          open={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          officer={selectedOfficer}
          onOpenTranscript={() => setIsTranscriptOpen(true)}
        />

        {/* Official Regulatory Training Transcript Modal (Guards & Personnel-4.png) */}
        <OfficerTranscriptModal
          open={isTranscriptOpen}
          onClose={() => setIsTranscriptOpen(false)}
          transcript={selectedOfficer?.transcript ?? null}
        />
      </div>
    </PageWraper>
  );
};

export default GuardsPersonnelPage;
