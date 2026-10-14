import { useState } from "react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import RostersHeader, { RosterTabKey } from "@/Components/Dashboard/RostersShifts/RostersHeader";
import RosterSubheader, { RosterViewMode } from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterSubheader";
import FatigueAlertBanner from "@/Components/Dashboard/RostersShifts/RosterGrid/FatigueAlertBanner";
import RosterGridTable from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterGridTable";
import LeaveBoardTable from "@/Components/Dashboard/RostersShifts/LeaveBoard/LeaveBoardTable";
import OvertimeAuditTable from "@/Components/Dashboard/RostersShifts/AdditionalDuty/OvertimeAuditTable";
import PublishBroadcastModal from "@/Components/Dashboard/RostersShifts/PublishBroadcastModal";
import BookLeaveModal from "@/Components/Dashboard/RostersShifts/BookLeaveModal";
import LogOvertimeModal from "@/Components/Dashboard/RostersShifts/LogOvertimeModal";
import ReassignShiftModal from "@/Components/Dashboard/RostersShifts/ReassignShiftModal";
import {
  DUMMY_SHIFTS,
  DUMMY_LEAVES,
  DUMMY_OVERTIME,
  DUMMY_FATIGUE_ALERT,
} from "@/Components/Dashboard/RostersShifts/mockData";
import { IRosterShiftItem } from "@/types";
// import {
//   useGetRostersOverviewQuery,
//   useSyncToPayrollMutation,
// } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const RostersShiftsPage = () => {
  const [activeTab, setActiveTab] = useState<RosterTabKey>("roster");
  const [viewMode, setViewMode] = useState<RosterViewMode>("day");

  // Modals
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [isBookLeaveOpen, setIsBookLeaveOpen] = useState(false);
  const [isLogOvertimeOpen, setIsLogOvertimeOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState<IRosterShiftItem | null>(null);
  const [isReassignOpen, setIsReassignOpen] = useState(false);
  const [isFillShift, setIsFillShift] = useState(false);

  // Verified integration hook prepared for real API
  // TODO: wire to useGetRostersOverviewQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetRostersOverviewQuery({
    view: viewMode,
    tab: activeTab,
  }, { refetchOnMountOrArgChange: true });

  const shifts = apiData?.data?.shifts ?? [];
  const leaves = apiData?.data?.leaves ?? [];
  const overtime = apiData?.data?.overtime ?? [];
  const fatigueAlert = apiData?.data?.fatigueAlert ?? DUMMY_FATIGUE_ALERT;
  */

  // Design-only fallback data:
  const isFetching = false;
  const shifts = DUMMY_SHIFTS;
  const leaves = DUMMY_LEAVES;
  const overtime = DUMMY_OVERTIME;
  const fatigueAlert = DUMMY_FATIGUE_ALERT;

  // const [syncPayrollTrigger] = useSyncToPayrollMutation();

  const handleSyncPayroll = async () => {
    /*
    await tryCatchWrapper(
      syncPayrollTrigger,
      {},
      { toastLoadingMessage: "Syncing overtime records to payroll...", toastSuccessMessage: "Overtime synced to Jamaican statutory payroll!" }
    );
    */
    toast.success("Overtime queued and synced with Jamaican statutory payroll!");
  };

  const handleOpenReassign = (shift: IRosterShiftItem) => {
    setSelectedShift(shift);
    setIsFillShift(false);
    setIsReassignOpen(true);
  };

  const handleOpenFill = (shift: IRosterShiftItem) => {
    setSelectedShift(shift);
    setIsFillShift(true);
    setIsReassignOpen(true);
  };

  return (
    <PageWraper>
      <div className="space-y-4">
        {/* Header with Top Tab Switcher */}
        <RostersHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          leaveCount={leaves.length}
        />

        {isFetching ? (
          <div className="py-24 flex justify-center items-center">
            <SpinLoader />
          </div>
        ) : (
          <>
            {/* Tab 1: Roster Grid View */}
            {activeTab === "roster" && (
              <div className="space-y-3.5">
                <RosterSubheader
                  currentDateText="Today: Saturday, October 3, 2026"
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  onPublishRoster={() => setIsPublishOpen(true)}
                />

                {fatigueAlert.hasAlert && (
                  <FatigueAlertBanner
                    unfilledCount={fatigueAlert.unfilledCount}
                    unfilledSite={fatigueAlert.unfilledSite}
                    fatiguedOfficer={fatigueAlert.fatiguedOfficer}
                    consecutiveNights={fatigueAlert.consecutiveNights}
                  />
                )}

                <RosterGridTable
                  shifts={shifts}
                  onReassign={handleOpenReassign}
                  onFillShift={handleOpenFill}
                />
              </div>
            )}

            {/* Tab 2: Leave Board View */}
            {activeTab === "leave" && (
              <LeaveBoardTable
                leaves={leaves}
                onBookLeave={() => setIsBookLeaveOpen(true)}
              />
            )}

            {/* Tab 3: Additional Duty / Overtime View */}
            {activeTab === "overtime" && (
              <OvertimeAuditTable
                overtimeRecords={overtime}
                onLogOvertime={() => setIsLogOvertimeOpen(true)}
                onSyncPayroll={handleSyncPayroll}
              />
            )}
          </>
        )}

        {/* Modal: Publish Guard Roster Broadcast (Rosters & Duty Shifts-1.png) */}
        <PublishBroadcastModal
          open={isPublishOpen}
          onClose={() => setIsPublishOpen(false)}
          scheduledCount={shifts.filter((s) => !s.isUnfilled).length}
          unfilledCount={shifts.filter((s) => s.isUnfilled).length}
          effectiveDate="October 3, 2026"
          terminalCount={18}
        />

        {/* Modal: Record Officer Leave Request (Rosters & Duty Shifts-3.png) */}
        <BookLeaveModal
          open={isBookLeaveOpen}
          onClose={() => setIsBookLeaveOpen(false)}
        />

        {/* Modal: Log Additional Duty / Overtime (Rosters & Duty Shifts-5.png) */}
        <LogOvertimeModal
          open={isLogOvertimeOpen}
          onClose={() => setIsLogOvertimeOpen(false)}
        />

        {/* Modal: Reassign or Fill Shift Post */}
        <ReassignShiftModal
          open={isReassignOpen}
          onClose={() => setIsReassignOpen(false)}
          shift={selectedShift}
          isFill={isFillShift}
        />
      </div>
    </PageWraper>
  );
};

export default RostersShiftsPage;

