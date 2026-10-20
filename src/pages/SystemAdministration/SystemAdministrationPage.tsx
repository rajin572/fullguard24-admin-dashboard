import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SystemAdministrationHeader, {
  SystemAdminTab,
} from "@/Components/Dashboard/SystemAdministration/SystemAdministrationHeader";
import OperatorAccountsTab from "@/Components/Dashboard/SystemAdministration/OperatorAccountsTab";
import TaxYearConfigurationTab from "@/Components/Dashboard/SystemAdministration/TaxYearConfigurationTab";
import InviteOperatorModal from "@/Components/Dashboard/SystemAdministration/InviteOperatorModal";
import AmendTaxThresholdModal from "@/Components/Dashboard/SystemAdministration/AmendTaxThresholdModal";
import {
  DUMMY_OPERATOR_ACCOUNTS,
  DUMMY_TAX_YEAR_PARAMETERS,
} from "@/Components/Dashboard/SystemAdministration/mockData";
import { IOperatorAccount, ISystemTaxParameters } from "@/types";

// Real API integration query hooks (ready for live endpoints):
// import {
//   useGetOperatorAccountsQuery,
//   useGetTaxYearParametersQuery,
// } from "@/redux/features/systemAdministration/systemAdministrationApi";

const SystemAdministrationPage = () => {
  const [activeTab, setActiveTab] = useState<SystemAdminTab>("operators");
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isAmendTaxModalOpen, setIsAmendTaxModalOpen] = useState(false);

  // TODO: wire to useGetOperatorAccountsQuery and useGetTaxYearParametersQuery once the endpoint exists.
  /*
  const { data: operatorData, isFetching: isFetchingOperators } = useGetOperatorAccountsQuery();
  const { data: taxData, isFetching: isFetchingTax } = useGetTaxYearParametersQuery();
  const operators = operatorData?.data?.data || DUMMY_OPERATOR_ACCOUNTS;
  const parameters = taxData?.data || DUMMY_TAX_YEAR_PARAMETERS;
  */
  const [operators, setOperators] = useState<IOperatorAccount[]>(
    DUMMY_OPERATOR_ACCOUNTS
  );
  const [parameters, setParameters] = useState<ISystemTaxParameters>(
    DUMMY_TAX_YEAR_PARAMETERS
  );

  return (
    <PageWraper className="space-y-6 bg-[#030712] min-h-screen text-slate-100 p-4 sm:p-6 lg:p-8">
      {/* Header with Breadcrumb, Title, Subtitle, and Pill Tab Switcher */}
      <SystemAdministrationHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Tab Views */}
      {activeTab === "operators" ? (
        <OperatorAccountsTab
          operators={operators}
          onInviteOperator={() => setIsInviteModalOpen(true)}
        />
      ) : (
        <TaxYearConfigurationTab
          parameters={parameters}
          onAmendTaxTables={() => setIsAmendTaxModalOpen(true)}
        />
      )}

      {/* Invite Operator Modal */}
      <InviteOperatorModal
        open={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSuccess={(newOperator) => {
          setOperators((prev) => [newOperator, ...prev]);
        }}
      />

      {/* Amend Tax-Year Threshold Modal */}
      <AmendTaxThresholdModal
        open={isAmendTaxModalOpen}
        onClose={() => setIsAmendTaxModalOpen(false)}
        parameters={parameters}
        onSuccess={(updatedParams) => {
          setParameters(updatedParams);
        }}
      />
    </PageWraper>
  );
};

export default SystemAdministrationPage;
