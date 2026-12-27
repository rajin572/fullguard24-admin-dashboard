import React from "react";
import { Check, Eye, X } from "lucide-react";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { RequestStatus } from "@/types";
import {
  RS_BTN_DARK,
  RS_CARD,
  RS_TAB_ACTIVE,
  RS_TAB_INACTIVE,
  RS_TAB_ITEM,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TABS,
} from "../rosterStyles";
import { cn } from "@/lib/utils";

export const REQUESTS_PER_PAGE = 10;
export type RequestFilter = RequestStatus | "all";

interface RequestBoardProps<T> {
  title: string;
  description: string;
  emptyText: string;
  columns: Column<T>[];
  rows: T[];
  total: number;
  page: number;
  setPage: (page: number) => void;
  filter: RequestFilter;
  onFilterChange: (filter: RequestFilter) => void;
  isLoading: boolean;
  isError: boolean;
}

/** Card with status tabs and a paged table, shared by the leave and overtime tabs. */
export const RequestBoard = <T,>({
  title,
  description,
  emptyText,
  columns,
  rows,
  total,
  page,
  setPage,
  filter,
  onFilterChange,
  isLoading,
  isError,
}: RequestBoardProps<T>) => (
  <div className={RS_CARD}>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1f2d46] px-4 py-3.5">
      <div>
        <h2 className="text-base font-semibold leading-tight text-white">{title}</h2>
        <p className="mt-1 text-[13px] text-slate-400">{description}</p>
      </div>
      <ReuseTabs
        options={[
          { value: "all", label: "All" },
          { value: "pending", label: "Pending" },
          { value: "approved", label: "Approved" },
          { value: "rejected", label: "Rejected" },
        ]}
        value={filter}
        onChange={(value) => onFilterChange(value as RequestFilter)}
        className={cn(RS_TABS, "max-w-full self-start overflow-x-auto")}
        itemClassName={RS_TAB_ITEM}
        activeItemClassName={RS_TAB_ACTIVE}
        inactiveItemClassName={RS_TAB_INACTIVE}
      />
    </div>
    {isLoading ? (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    ) : isError ? (
      <p className="py-20 text-center text-sm text-slate-300">Could not load the requests. Please try again.</p>
    ) : rows.length === 0 ? (
      <p className="py-14 text-center text-sm text-slate-400">{emptyText}</p>
    ) : (
      <ReusableTable<T>
        data={rows}
        columns={columns}
        pagination={total > REQUESTS_PER_PAGE}
        currentPage={page}
        setCurrentPage={setPage}
        limit={REQUESTS_PER_PAGE}
        total={total}
        headerRowClassName={RS_TABLE_HEADER_ROW}
        rowClassName={RS_TABLE_ROW}
        containerClassName={RS_TABLE}
      />
    )}
  </div>
);

interface RequestActionsProps {
  status: RequestStatus;
  name: string;
  onView: () => void;
  onReview: (status: "approved" | "rejected") => void;
}

export const RequestActions: React.FC<RequestActionsProps> = ({ status, name, onView, onReview }) => (
  <div className="flex items-center gap-1.5">
    {status === "pending" && (
      <>
        <Button
          type="button"
          onClick={() => onReview("approved")}
          aria-label={`Approve ${name}`}
          className={cn(RS_BTN_DARK, "gap-1 px-2 text-[#00d199] hover:text-[#00d199]")}
        >
          <Check className="size-3.5" />
          Approve
        </Button>
        <Button
          type="button"
          onClick={() => onReview("rejected")}
          aria-label={`Reject ${name}`}
          className={cn(RS_BTN_DARK, "gap-1 px-2 text-[#ff5267] hover:text-[#ff5267]")}
        >
          <X className="size-3.5" />
          Reject
        </Button>
      </>
    )}
    <Button type="button" onClick={onView} aria-label={`Details: ${name}`} className={cn(RS_BTN_DARK, "px-2")}>
      <Eye className="size-3.5" />
    </Button>
  </div>
);
