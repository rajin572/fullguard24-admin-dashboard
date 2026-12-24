import React from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";

interface GuardsFiltersProps {
  setSearch: (value: string) => void;
  setPage: (page: number) => void;
}

const GuardsFilters: React.FC<GuardsFiltersProps> = ({ setSearch, setPage }) => (
  <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl p-3">
    <ReuseSearchInput
      placeholder="Search by guard name..."
      setSearch={setSearch}
      setPage={setPage}
      className="w-full"
      inputClassName="!h-[38px] !bg-[#05091b] !border-[#1f2d46] !rounded-lg !text-[13px] !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 focus-visible:!border-[#08a4cb]"
    />
  </div>
);

export default GuardsFilters;
