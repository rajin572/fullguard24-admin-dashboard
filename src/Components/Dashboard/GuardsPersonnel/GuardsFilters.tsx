import React from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";

interface GuardsFiltersProps {
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  roleFilter: string;
  setRoleFilter: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

const ROLE_OPTIONS = [
  { value: "ALL", label: "All Roles" },
  { value: "Senior Armed Response", label: "Senior Armed Response" },
  { value: "Gate Controller", label: "Gate Controller" },
  { value: "Shift Supervisor", label: "Shift Supervisor" },
  { value: "Patrol Officer", label: "Patrol Officer" },
  { value: "K9 Handler", label: "K9 Handler" },
];

const STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "ON_DUTY", label: "On Duty" },
  { value: "MISSING", label: "Missing" },
  { value: "OFF_DUTY", label: "Off Duty" },
];

const GuardsFilters: React.FC<GuardsFiltersProps> = ({
  setSearch,
  roleFilter,
  setRoleFilter,
  statusFilter,
  setStatusFilter,
  setPage,
}) => {
  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3 flex flex-col md:flex-row items-center gap-3">
      <div className="flex-1 w-full">
        <ReuseSearchInput
          setSearch={setSearch}
          setPage={setPage}
          placeholder="Search by guard name, Employee ID (FG-XXXX), PSRA#, post..."
          className="w-full !bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-500 h-10 rounded-lg"
        />
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-full md:w-44">
          <ReuseFilterSelect
            options={ROLE_OPTIONS}
            value={roleFilter}
            onChange={(val) => {
              setRoleFilter(val);
              setPage(1);
            }}
            placeholder="All Roles"
            triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 h-10 rounded-lg"
            contentClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200"
          />
        </div>

        <div className="w-full md:w-40">
          <ReuseFilterSelect
            options={STATUS_OPTIONS}
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setPage(1);
            }}
            placeholder="All Statuses"
            triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 h-10 rounded-lg"
            contentClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200"
          />
        </div>
      </div>
    </div>
  );
};

export default GuardsFilters;
