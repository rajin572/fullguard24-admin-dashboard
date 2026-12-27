import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import RostersHeader, { RosterTabKey } from "@/Components/Dashboard/RostersShifts/RostersHeader";
import RosterBoard from "@/Components/Dashboard/RostersShifts/RosterGrid/RosterBoard";
import LeaveBoard from "@/Components/Dashboard/RostersShifts/LeaveBoard/LeaveBoard";
import OvertimeBoard from "@/Components/Dashboard/RostersShifts/AdditionalDuty/OvertimeBoard";
import { RosterFocus } from "@/Components/Dashboard/RostersShifts/rosterUtils";
import { useGetCommunitiesQuery } from "@/redux/features/sitesFleet/sitesFleetApi";
import {
  useGetPendingLeaveCountQuery,
  useGetPendingOvertimeCountQuery,
} from "@/redux/features/rostersShifts/rostersShiftsApi";

const RostersShiftsPage = () => {
  const [activeTab, setActiveTab] = useState<RosterTabKey>("roster");
  const [communityId, setCommunityId] = useState<number | null>(null);
  const [focus, setFocus] = useState<RosterFocus | null>(null);

  const { data: communitiesData, isLoading, isError } = useGetCommunitiesQuery();
  const { data: leaveCount } = useGetPendingLeaveCountQuery(undefined, { refetchOnMountOrArgChange: true });
  const { data: overtimeCount } = useGetPendingOvertimeCountQuery(undefined, { refetchOnMountOrArgChange: true });

  const communities = communitiesData?.data ?? [];
  const community = communities.find((item) => item.id === communityId) ?? communities[0];

  // The board unmounts with its tab, so it always opens on the focus dates.
  const showOnRoster = (next: RosterFocus) => {
    setFocus(next);
    if (next.communityId) setCommunityId(next.communityId);
    setActiveTab("roster");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:px-[26px] lg:py-7 space-y-3">
      <RostersHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        pendingLeaves={leaveCount?.data?.pending_count ?? 0}
        pendingOvertime={overtimeCount?.data?.pending_count ?? 0}
      />

      {activeTab === "leave" && <LeaveBoard onShowOnRoster={showOnRoster} />}
      {activeTab === "overtime" && <OvertimeBoard onShowOnRoster={showOnRoster} />}
      {activeTab === "roster" &&
        (community ? (
          <RosterBoard
            communities={communities}
            community={community}
            onCommunityChange={setCommunityId}
            focus={focus}
            onDismissFocus={() => setFocus(null)}
          />
        ) : isLoading ? (
          <div className="flex justify-center py-20">
            <SpinLoader />
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-slate-300">
            {isError ? "Could not load the sites. Please try again." : "Add a community first to plan its roster."}
          </p>
        ))}
    </div>
  );
};

export default RostersShiftsPage;
