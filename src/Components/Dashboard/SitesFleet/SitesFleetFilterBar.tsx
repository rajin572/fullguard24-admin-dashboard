import React from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";

interface SitesFleetFilterBarProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  selectedTier: string;
  setSelectedTier: (val: string) => void;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
}

const TIER_OPTIONS = [
  { value: "all", label: "All Tiers" },
  { value: "SOVEREIGN", label: "Sovereign" },
  { value: "FORTRESS", label: "Fortress" },
  { value: "CITADEL", label: "Citadel" },
  { value: "VANGUARD", label: "Vanguard" },
];

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "PENDING", label: "Pending" },
  { value: "EXPIRED", label: "Expired" },
];

const SitesFleetFilterBar: React.FC<SitesFleetFilterBarProps> = ({
  setSearchTerm,
  selectedTier,
  setSelectedTier,
  selectedStatus,
  setSelectedStatus,
}) => {
  return (
    <div className="bg-[#0c1427]/90 border border-[#1b253d] rounded-xl p-3 flex flex-col md:flex-row gap-3 items-center justify-between">
      {/* Search Input */}
      <div className="w-full md:flex-1">
        <ReuseSearchInput
          placeholder="Search by community name, parish, or Head of Security..."
          setSearch={setSearchTerm}
          className="w-full"
          inputClassName="!bg-[#080f1e] !border-[#1f2e4d] !rounded-lg text-xs sm:text-sm !text-slate-200 placeholder:!text-slate-500 !h-9 sm:!h-10 focus:!border-cyan-500"
        />
      </div>

      {/* Select Filter: Tiers & Statuses */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-full sm:w-44">
          <ReuseFilterSelect
            options={TIER_OPTIONS}
            value={selectedTier}
            onChange={setSelectedTier}
            placeholder="All Tiers"
            triggerClassName="!bg-[#080f1e] !border-[#1f2e4d] !text-slate-200 text-xs sm:text-sm !h-9 sm:!h-10 !rounded-lg"
            contentClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200"
          />
        </div>

        <div className="w-full sm:w-44">
          <ReuseFilterSelect
            options={STATUS_OPTIONS}
            value={selectedStatus}
            onChange={setSelectedStatus}
            placeholder="All Statuses"
            triggerClassName="!bg-[#080f1e] !border-[#1f2e4d] !text-slate-200 text-xs sm:text-sm !h-9 sm:!h-10 !rounded-lg"
            contentClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200"
          />
        </div>
      </div>
    </div>
  );
};

export default SitesFleetFilterBar;
