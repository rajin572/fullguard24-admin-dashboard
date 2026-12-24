import React, { useState } from "react";
import { Pencil, Plus, SquareDot, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { ICommunityDetail, IStandingOrder } from "@/types";
import { useDeleteStandingOrderMutation, useGetStandingOrdersQuery } from "@/redux/features/sitesFleet/sitesFleetApi";
import { formatDate } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SfSectionBanner } from "../shared/SitesFleetShared";
import { SF_BADGE_CYAN, SF_BTN_CYAN_OUTLINE, SF_PANEL, SF_TEXT_EMERALD } from "../sitesFleetStyles";
import StandingOrderForm from "./StandingOrderForm";
import { cn } from "@/lib/utils";

interface SiteStandingOrdersTabProps {
  community: ICommunityDetail;
}

const PAGE_SIZE = 10;

/** "1.2" → "1.3". Anything that isn't a plain number version is left for the admin to fill in. */
const nextVersion = (version: string | null) => {
  if (!version) return "1.0";
  const parts = version.replace(/^v/i, "").split(".");
  if (parts.some((part) => !/^\d+$/.test(part))) return "";
  if (parts.length === 1) return `${parts[0]}.1`;
  return [...parts.slice(0, -1), Number(parts[parts.length - 1]) + 1].join(".");
};

const SiteStandingOrdersTab: React.FC<SiteStandingOrdersTabProps> = ({ community }) => {
  const [page, setPage] = useState(1);
  /** "new" = add form, a number = that order is being edited. */
  const [editing, setEditing] = useState<"new" | number | null>(null);
  const [toDelete, setToDelete] = useState<IStandingOrder | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading, isError } = useGetStandingOrdersQuery(
    { community_id: community.id, page, per_page: PAGE_SIZE },
    { refetchOnMountOrArgChange: true }
  );
  const orders = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  // The newest order comes first. The community's own `active_standing_order_version` is not used
  // because the backend keeps the old number after that order is deleted.
  const { data: firstPage } = useGetStandingOrdersQuery({ community_id: community.id, page: 1, per_page: PAGE_SIZE });
  const activeVersion = firstPage?.data?.data?.[0]?.version_label.replace(/^v/i, "") ?? null;
  const [deleteOrder] = useDeleteStandingOrderMutation();

  const handleDelete = async (order: IStandingOrder) => {
    setIsDeleting(true);
    const res = await tryCatchWrapper(
      deleteOrder,
      { params: { id: order.id } },
      { toastLoadingMessage: "Deleting standing order..." }
    );
    setIsDeleting(false);
    if (!res?.success) return;
    if (editing === order.id) setEditing(null);
    if (orders.length === 1 && page > 1) setPage(page - 1);
    setToDelete(null);
  };

  const closeForm = () => setEditing(null);

  return (
    <div className="space-y-4">
      <SfSectionBanner
        icon={<SquareDot className="w-3.5 h-3.5 text-white" />}
        title={
          <>
            Post Standing Orders &amp; SOP Directives
            {activeVersion && (
              <span className={cn(SF_BADGE_CYAN, "ml-2 normal-case font-medium")}>v{activeVersion}</span>
            )}
          </>
        }
        description={`Legally binding post orders for ${community.name}. All on-duty officers must digitally sign and comply.`}
        actions={
          <Button
            type="button"
            onClick={() => setEditing((prev) => (prev === "new" ? null : "new"))}
            className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Amendment
          </Button>
        }
      />

      {editing === "new" && (
        <StandingOrderForm
          communityId={community.id}
          suggestedVersion={nextVersion(activeVersion)}
          onClose={closeForm}
        />
      )}

      {isLoading ? (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      ) : isError || !orders.length ? (
        <div className={cn(SF_PANEL, "py-8 text-center text-sm text-slate-400")}>
          {isError ? "Could not load standing orders. Please try again." : "No standing orders for this community yet."}
        </div>
      ) : (
        <div className="space-y-3.5">
          {orders.map((order, index) =>
            editing === order.id ? (
              <StandingOrderForm
                key={order.id}
                communityId={community.id}
                orderId={order.id}
                suggestedVersion=""
                onClose={closeForm}
              />
            ) : (
              <div key={order.id} className={cn(SF_PANEL, "px-4 py-4")}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5">
                  <h5 className="flex items-start gap-1.5 text-xs font-bold text-white min-w-0">
                    <span className="w-2 h-2 mt-1 rounded-full bg-white shrink-0" />
                    {(page - 1) * PAGE_SIZE + index + 1}. {order.title}
                  </h5>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className={cn("flex items-center gap-1.5 font-mono text-[10px] mr-1.5", SF_TEXT_EMERALD)}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      Digitally Enforced
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditing(order.id)}
                      aria-label={`Edit ${order.title}`}
                      className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setToDelete(order)}
                      aria-label={`Delete ${order.title}`}
                      className="p-1 rounded text-slate-400 hover:text-[#ff5871] hover:bg-white/5"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-[13px] text-slate-200 mt-2 leading-relaxed whitespace-pre-line">{order.instructions}</p>
                <p className="text-[11px] text-slate-400 mt-2">
                  {[`v${order.version_label.replace(/^v/i, "")}`, order.reviewer_name && `Reviewed by ${order.reviewer_name}`, formatDate(order.created_at)]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              </div>
            )
          )}
          {total > PAGE_SIZE && (
            <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={PAGE_SIZE} total={total} />
          )}
        </div>
      )}

      <ConfirmModal<IStandingOrder>
        open={!!toDelete}
        onCancel={() => setToDelete(null)}
        currentRecord={toDelete}
        onConfirm={handleDelete}
        title="Delete Standing Order"
        description={`Delete "${toDelete?.title ?? ""}"? This cannot be undone.`}
        confirmText="Delete"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default SiteStandingOrdersTab;
