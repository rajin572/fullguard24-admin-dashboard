import React from "react";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

interface SitesFleetFilterBarProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  selectedTier: string;
  setSelectedTier: (val: string) => void;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
}

const SitesFleetFilterBar: React.FC<SitesFleetFilterBarProps> = ({
  searchTerm,
  setSearchTerm,
  selectedTier,
  setSelectedTier,
  selectedStatus,
  setSelectedStatus,
}) => {
  return (
    <div className="bg-[#0c1427]/90 border border-[#1b253d] rounded-xl p-3 flex flex-col md:flex-row gap-3 items-center justify-between">
      {/* Search Input */}
      <div className="relative w-full md:flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by community name, parish, or Head of Security..."
          className="w-full bg-[#080f1e] border border-[#1f2e4d] rounded-lg pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
        />
      </div>

      {/* Select Filter: Tiers */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-full sm:w-44">
          <Select value={selectedTier} onValueChange={setSelectedTier}>
            <SelectTrigger className="w-full bg-[#080f1e] border-[#1f2e4d] text-slate-200 text-xs sm:text-sm h-9">
              <SelectValue placeholder="All Tiers" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1426] border-[#1f2e4d] text-slate-200">
              <SelectItem value="all">All Tiers</SelectItem>
              <SelectItem value="SOVEREIGN">Sovereign</SelectItem>
              <SelectItem value="FORTRESS">Fortress</SelectItem>
              <SelectItem value="CITADEL">Citadel</SelectItem>
              <SelectItem value="VANGUARD">Vanguard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Select Filter: Statuses */}
        <div className="w-full sm:w-44">
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full bg-[#080f1e] border-[#1f2e4d] text-slate-200 text-xs sm:text-sm h-9">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1426] border-[#1f2e4d] text-slate-200">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="EXPIRED">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default SitesFleetFilterBar;

