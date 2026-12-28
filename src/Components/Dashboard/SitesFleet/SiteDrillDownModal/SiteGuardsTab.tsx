import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import GuardAvatar from "@/Components/Dashboard/GuardsPersonnel/GuardAvatar";
import { useGetCommunityGuardsQuery, useRemoveGuardFromCommunityMutation } from "@/redux/features/guard/guardApi";
import { ICommunityDetail, ICommunityGuard } from "@/types";
import { personName } from "@/utils/personName";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SF_BTN_CYAN_OUTLINE } from "../sitesFleetStyles";
import AddCommunityGuardForm from "./AddCommunityGuardForm";
import { cn } from "@/lib/utils";

interface SiteGuardsTabProps {
  community: ICommunityDetail;
}

const PAGE_SIZE = 10;

const SiteGuardsTab: React.FC<SiteGuardsTabProps> = ({ community }) => {
  const [page, setPage] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [toRemove, setToRemove] = useState<ICommunityGuard | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const [removeGuard] = useRemoveGuardFromCommunityMutation();
  const { data, isLoading, isError } = useGetCommunityGuardsQuery(
    { community_id: community.id, page, per_page: PAGE_SIZE },
    { refetchOnMountOrArgChange: true }
  );
  const guards = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  const handleRemove = async (guard: ICommunityGuard) => {
    setIsRemoving(true);
    const res = await tryCatchWrapper(
      removeGuard,
      { params: { community_id: community.id, guard_id: guard.id } },
      { toastLoadingMessage: "Removing guard..." }
    );
    setIsRemoving(false);
    if (!res?.success) return;
    if (guards.length === 1 && page > 1) setPage(page - 1);
    setToRemove(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-3">
        <h4 className="text-sm font-semibold text-white uppercase tracking-wide">
          Guards Currently Deployed at {community.name}
          {data && ` (${total})`}
        </h4>
        <Button
          type="button"
          onClick={() => setIsAdding((prev) => !prev)}
          className={cn(SF_BTN_CYAN_OUTLINE, "gap-1 shrink-0")}
        >
          <Plus className="w-3.5 h-3.5" />
          Add Guard
        </Button>
      </div>

      {isAdding && (
        <div className="mb-4">
          <AddCommunityGuardForm community={community} onClose={() => setIsAdding(false)} />
        </div>
      )}

      {isLoading ? (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      ) : isError || !guards.length ? (
        <div className="border-y border-[#253249] py-12 text-center text-sm text-slate-400">
          {isError ? "Could not load this community's guards. Please try again later." : "No guards assigned to this community yet."}
        </div>
      ) : (
        <>
          <ul className="divide-y divide-[#253249] border-y border-[#253249]">
            {guards.map((guard) => {
              const name = personName(guard) || `Guard #${guard.id}`;
              return (
                <li key={guard.id} className="flex items-center gap-3 py-3">
                  <GuardAvatar name={name} avatar={guard.avatar} className="size-9" fallbackClassName="bg-[#182747] text-xs" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white truncate">{name}</p>
                    <p className="text-xs text-slate-400">
                      {guard.pivot?.designation ?? guard.designation ?? guard.guard?.operational_role ?? "—"}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#00bbd4]">
                    {guard.pivot?.assigned_tactical_post ??
                      guard.assigned_tactical_post ??
                      guard.guard?.assigned_tactical_post}
                  </span>
                  <button
                    type="button"
                    onClick={() => setToRemove(guard)}
                    aria-label={`Remove ${name}`}
                    className="p-1 rounded text-slate-400 hover:text-[#ff5871] hover:bg-white/5"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
          {total > PAGE_SIZE && (
            <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={PAGE_SIZE} total={total} />
          )}
        </>
      )}

      <ConfirmModal<ICommunityGuard>
        open={!!toRemove}
        onCancel={() => setToRemove(null)}
        currentRecord={toRemove}
        onConfirm={handleRemove}
        title="Remove Guard"
        description={`Remove ${personName(toRemove)} from ${community.name}? The guard's profile is kept.`}
        confirmText="Remove"
        variant="danger"
        iconPreset="delete"
        loading={isRemoving}
      />
    </div>
  );
};

export default SiteGuardsTab;
