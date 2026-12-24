import { useMemo, useState } from "react";
import { addDays, addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek } from "date-fns";
import { toast } from "sonner";
import RostersHeader, { RosterTabKey } from "@/Components/Dashboard/RostersShifts/RostersHeader";
import RosterSubheader, { RosterViewMode } from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterSubheader";
import FatigueAlertBanner from "@/Components/Dashboard/RostersShifts/RosterGrid/FatigueAlertBanner";
import RosterGridTable from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterGridTable";
import RosterWeekTable from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterWeekTable";
import RosterMonthGrid from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterMonthGrid";
import LeaveBoardTable from "@/Components/Dashboard/RostersShifts/LeaveBoard/LeaveBoardTable";
import OvertimeAuditTable from "@/Components/Dashboard/RostersShifts/AdditionalDuty/OvertimeAuditTable";
import AssignShiftModal from "@/Components/Dashboard/RostersShifts/AssignShiftModal";
import ReassignShiftModal from "@/Components/Dashboard/RostersShifts/ReassignShiftModal";
import PublishBroadcastModal from "@/Components/Dashboard/RostersShifts/PublishBroadcastModal";
import BookLeaveModal from "@/Components/Dashboard/RostersShifts/BookLeaveModal";
import LogOvertimeModal from "@/Components/Dashboard/RostersShifts/LogOvertimeModal";
import {
  DUMMY_FATIGUE_ALERT,
  DUMMY_LEAVES,
  DUMMY_OVERTIME,
  DUMMY_POSTS,
  DUMMY_TODAY,
  DUMMY_TODAY_SHIFTS,
  getDummyPlan,
} from "@/Components/Dashboard/RostersShifts/mockData";
import { IRosterShiftItem } from "@/types";
// import { useGetRostersOverviewQuery, useSyncToPayrollMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

/** Roster weeks run Saturday to Friday. */
const WEEK = { weekStartsOn: 6 } as const;

const RostersShiftsPage = () => {
  const [activeTab, setActiveTab] = useState<RosterTabKey>("roster");
  const [viewMode, setViewMode] = useState<RosterViewMode>("day");
  /** Any day inside the week or month on screen. */
  const [cursor, setCursor] = useState(DUMMY_TODAY);
  const [selectedShift, setSelectedShift] = useState<IRosterShiftItem | null>(null);
  const [openModal, setOpenModal] = useState<"publish" | "leave" | "overtime" | null>(null);

  // TODO: wire to useGetRostersOverviewQuery and useSyncToPayrollMutation once the endpoints exist.
  /*
  const { data, isFetching } = useGetRostersOverviewQuery(
    { view: viewMode, tab: activeTab, date: format(cursor, "yyyy-MM-dd") },
    { refetchOnMountOrArgChange: true }
  );
  const [syncToPayroll] = useSyncToPayrollMutation();
  const handleSyncPayroll = () =>
    tryCatchWrapper(syncToPayroll, {}, { toastLoadingMessage: "Syncing overtime to payroll..." });
  */
  const handleSyncPayroll = () => toast.info("Payroll sync is not connected yet.");

  const days = useMemo(() => {
    const start = viewMode === "month" ? startOfMonth(cursor) : cursor;
    const end = viewMode === "month" ? endOfMonth(cursor) : cursor;
    return eachDayOfInterval({ start: startOfWeek(start, WEEK), end: endOfWeek(end, WEEK) });
  }, [cursor, viewMode]);
  const plannedShifts = useMemo(() => days.flatMap(getDummyPlan), [days]);

  const periodText = {
    day: `Today: ${format(DUMMY_TODAY, "EEEE, MMMM d, yyyy")}`,
    week: `Week of ${format(days[0], "EEE, MMM d")} – ${format(days[days.length - 1], "EEE, MMM d, yyyy")}`,
    month: format(cursor, "MMMM yyyy"),
  }[viewMode];

  const handleViewChange = (mode: RosterViewMode) => {
    setViewMode(mode);
    setCursor(DUMMY_TODAY);
  };

  const handleStep = (direction: 1 | -1) =>
    setCursor((day) => (viewMode === "month" ? addMonths(day, direction) : addDays(day, direction * 7)));

  const closeModal = () => setOpenModal(null);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:px-[26px] lg:py-7 space-y-3">
      <RostersHeader activeTab={activeTab} onTabChange={setActiveTab} leaveCount={DUMMY_LEAVES.length} />

      {activeTab === "roster" && (
        <div className="space-y-2.5">
          <RosterSubheader
            periodText={periodText}
            viewMode={viewMode}
            onViewModeChange={handleViewChange}
            onStep={viewMode === "day" ? undefined : handleStep}
            onPublishRoster={() => setOpenModal("publish")}
          />
          <FatigueAlertBanner message={DUMMY_FATIGUE_ALERT} />
          {viewMode === "day" && <RosterGridTable shifts={DUMMY_TODAY_SHIFTS} onSelectShift={setSelectedShift} />}
          {viewMode === "week" && (
            <RosterWeekTable
              posts={DUMMY_POSTS}
              days={days}
              today={DUMMY_TODAY}
              shifts={plannedShifts}
              onSelectShift={setSelectedShift}
            />
          )}
          {viewMode === "month" && (
            <RosterMonthGrid
              days={days}
              month={cursor}
              today={DUMMY_TODAY}
              shifts={plannedShifts}
              onSelectDay={(day) => {
                setCursor(day);
                setViewMode("week");
              }}
            />
          )}
        </div>
      )}

      {activeTab === "leave" && <LeaveBoardTable leaves={DUMMY_LEAVES} onBookLeave={() => setOpenModal("leave")} />}

      {activeTab === "overtime" && (
        <OvertimeAuditTable
          overtimeRecords={DUMMY_OVERTIME}
          onLogOvertime={() => setOpenModal("overtime")}
          onSyncPayroll={handleSyncPayroll}
        />
      )}

      {selectedShift &&
        (selectedShift.guard ? (
          <ReassignShiftModal
            shift={selectedShift}
            currentGuard={selectedShift.guard}
            onClose={() => setSelectedShift(null)}
          />
        ) : (
          <AssignShiftModal shift={selectedShift} onClose={() => setSelectedShift(null)} />
        ))}

      {openModal === "publish" && (
        <PublishBroadcastModal
          onClose={closeModal}
          scheduledCount={DUMMY_TODAY_SHIFTS.length}
          unfilledCount={DUMMY_TODAY_SHIFTS.filter((shift) => !shift.guard).length}
          effectiveDate={format(DUMMY_TODAY, "MMMM d, yyyy")}
          terminalCount={18}
        />
      )}
      {openModal === "leave" && <BookLeaveModal onClose={closeModal} />}
      {openModal === "overtime" && <LogOvertimeModal onClose={closeModal} />}
    </div>
  );
};

export default RostersShiftsPage;
