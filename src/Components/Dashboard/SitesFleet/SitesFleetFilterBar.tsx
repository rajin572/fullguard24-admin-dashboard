import React from "react";
import { Plus } from "lucide-react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { Button } from "@/Components/ui/button";

interface SitesFleetFilterBarProps {
  setSearch: (value: string) => void;
  setCurrentPage: (page: number) => void;
  onAddClient: () => void;
}

const SitesFleetFilterBar: React.FC<SitesFleetFilterBarProps> = ({ setSearch, setCurrentPage, onAddClient }) => (
  <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl p-3.5 flex flex-col sm:flex-row gap-3 sm:items-center">
    <ReuseSearchInput
      placeholder="Search by community name, phase, or gatehouse..."
      setSearch={setSearch}
      setPage={setCurrentPage}
      debounceDelay={200}
      className="w-full sm:flex-1"
      inputClassName="!h-[38px] !bg-[#05091b] !border-[#1f2d46] !rounded-lg !text-sm !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 focus-visible:!border-[#08a4cb]"
    />
    <Button
      type="button"
      onClick={onAddClient}
      className="h-[38px] px-5 rounded-lg bg-linear-to-r from-[#077fbc] to-[#03b7cf] hover:from-[#0a8fd0] hover:to-[#08c6dd] text-white text-sm font-medium shadow-none gap-1 shrink-0"
    >
      <Plus className="w-4 h-4" />
      Add Client
    </Button>
  </div>
);

export default SitesFleetFilterBar;
