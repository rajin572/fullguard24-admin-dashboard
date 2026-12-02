import React from "react";
import { Plus } from "lucide-react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Button } from "@/Components/ui/button";
import { TIER_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from "./mockData";

interface SitesFleetFilterBarProps {
  setSearchTerm: (val: string) => void;
  selectedTier: string;
  setSelectedTier: (val: string) => void;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
  setCurrentPage?: (page: number) => void;
  onAddClient: () => void;
}

const SELECT_TRIGGER =
  "!h-[38px] !w-full !bg-[#05091b] !border-[#1f2d46] !text-white !text-sm !rounded-lg !px-3";
const SELECT_CONTENT = "!bg-[#111a2d] !border-[#2b3b54] !text-slate-200";

const SitesFleetFilterBar: React.FC<SitesFleetFilterBarProps> = ({
  setSearchTerm,
  selectedTier,
  setSelectedTier,
  selectedStatus,
  setSelectedStatus,
  setCurrentPage,
  onAddClient,
}) => {
  const handleTier = (val: string) => {
    setSelectedTier(val);
    setCurrentPage?.(1);
  };
  const handleStatus = (val: string) => {
    setSelectedStatus(val);
    setCurrentPage?.(1);
  };

  return (
    <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl p-3.5 flex flex-col lg:flex-row gap-3 lg:items-center">
      <ReuseSearchInput
        placeholder="Search by community name, parish, or Head of Security..."
        setSearch={setSearchTerm}
        setPage={setCurrentPage}
        className="w-full lg:flex-1"
        inputClassName="!h-[38px] !bg-[#05091b] !border-[#1f2d46] !rounded-lg !text-sm !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 focus-visible:!border-[#08a4cb]"
      />

      <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
        <div className="grid grid-cols-2 gap-3 w-full sm:w-auto">
          <ReuseFilterSelect
            options={TIER_FILTER_OPTIONS}
            value={selectedTier}
            onChange={handleTier}
            placeholder="All Tiers"
            className="sm:w-36"
            triggerClassName={SELECT_TRIGGER}
            contentClassName={SELECT_CONTENT}
          />
          <ReuseFilterSelect
            options={STATUS_FILTER_OPTIONS}
            value={selectedStatus}
            onChange={handleStatus}
            placeholder="All Statuses"
            className="sm:w-36"
            triggerClassName={SELECT_TRIGGER}
            contentClassName={SELECT_CONTENT}
          />
        </div>

        <Button
          type="button"
          onClick={onAddClient}
          className="h-[38px] px-5 rounded-lg bg-linear-to-r from-[#077fbc] to-[#03b7cf] hover:from-[#0a8fd0] hover:to-[#08c6dd] text-white text-sm font-medium shadow-none gap-1 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Client
        </Button>
      </div>
    </div>
  );
};

export default SitesFleetFilterBar;
