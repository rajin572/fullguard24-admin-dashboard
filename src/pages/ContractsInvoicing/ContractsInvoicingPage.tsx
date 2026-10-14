import { useState } from "react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ContractsInvoicingHeader, {
  ContractsInvoicingTabKey,
} from "@/Components/Dashboard/ContractsInvoicing/ContractsInvoicingHeader";
import InvoicesTable from "@/Components/Dashboard/ContractsInvoicing/Invoices/InvoicesTable";
import InvoiceDetailsModal from "@/Components/Dashboard/ContractsInvoicing/Invoices/InvoiceDetailsModal";
import GenerateInvoiceModal from "@/Components/Dashboard/ContractsInvoicing/Invoices/GenerateInvoiceModal";
import VerifiedHoursView from "@/Components/Dashboard/ContractsInvoicing/VerifiedHours/VerifiedHoursView";
import RateCardsView from "@/Components/Dashboard/ContractsInvoicing/RateCards/RateCardsView";
import {
  DUMMY_INVOICES,
  DUMMY_VERIFIED_HOURS,
  DUMMY_RATE_CARDS,
} from "@/Components/Dashboard/ContractsInvoicing/mockData";
import {
  ICommunityInvoiceItem,
  // IVerifiedHoursMetrics,
  // IRateCardItem,
} from "@/types";
// import {
//   useGetCommunityInvoicesQuery,
//   useGetVerifiedHoursMetricsQuery,
//   useGetRateCardsQuery,
//   useExportStatementsMutation,
// } from "@/redux/features/contractsInvoicing/contractsInvoicingApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const ContractsInvoicingPage = () => {
  const [activeTab, setActiveTab] = useState<ContractsInvoicingTabKey>("invoices");

  // Modals state
  const [selectedInvoice, setSelectedInvoice] = useState<ICommunityInvoiceItem | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  // Verified integration hooks prepared for real API
  // TODO: wire to useGetCommunityInvoicesQuery once the endpoint exists.
  /*
  const { data: invoicesData, isFetching: isFetchingInvoices } = useGetCommunityInvoicesQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const { data: verifiedHoursData, isFetching: isFetchingVerifiedHours } = useGetVerifiedHoursMetricsQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const { data: rateCardsData, isFetching: isFetchingRateCards } = useGetRateCardsQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const [exportStatementsTrigger] = useExportStatementsMutation();

  const invoices = invoicesData?.data?.data ?? DUMMY_INVOICES;
  const verifiedHours = verifiedHoursData?.data ?? DUMMY_VERIFIED_HOURS;
  const rateCards = rateCardsData?.data?.data ?? DUMMY_RATE_CARDS;
  const isFetching = isFetchingInvoices || isFetchingVerifiedHours || isFetchingRateCards;
  */

  // Design-only fallback data:
  const isFetching = false;
  const invoices = DUMMY_INVOICES;
  const verifiedHours = DUMMY_VERIFIED_HOURS;
  const rateCards = DUMMY_RATE_CARDS;

  const handleViewInvoiceDetails = (invoice: ICommunityInvoiceItem) => {
    setSelectedInvoice(invoice);
    setIsDetailsModalOpen(true);
  };

  const handleExportStatements = async () => {
    /*
    const res = await tryCatchWrapper(
      exportStatementsTrigger,
      {},
      { toastLoadingMessage: "Exporting statements...", toastSuccessMessage: "Statements exported successfully!" }
    );
    if (res?.success) {
      // export statements logic
    }
    */
    toast.success("Exporting contracted revenue & billing statements...");
  };

  return (
    <PageWraper className="space-y-5 bg-[#030712] min-h-screen text-slate-100 p-4 md:p-6">
      {/* Header with 3 top tabs & action buttons */}
      <ContractsInvoicingHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        invoiceCount={invoices.length}
        onGenerateInvoice={() => setIsGenerateModalOpen(true)}
        onExportStatements={handleExportStatements}
      />

      {isFetching ? (
        <div className="py-24 flex justify-center">
          <SpinLoader />
        </div>
      ) : (
        <>
          {/* Tab 1: Community Invoices */}
          {activeTab === "invoices" && (
            <div className="space-y-4">
              <InvoicesTable
                invoices={invoices}
                onViewDetails={handleViewInvoiceDetails}
              />
            </div>
          )}

          {/* Tab 2: Verified Guard Hours */}
          {activeTab === "verified-hours" && (
            <div className="space-y-4">
              <VerifiedHoursView metrics={verifiedHours} />
            </div>
          )}

          {/* Tab 3: Master Rate Cards (JMD) */}
          {activeTab === "rate-cards" && (
            <div className="space-y-4">
              <RateCardsView rateCards={rateCards} />
            </div>
          )}
        </>
      )}

      {/* Invoice Details Modal */}
      <InvoiceDetailsModal
        open={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
      />

      {/* Generate Monthly Community Invoice Modal */}
      <GenerateInvoiceModal
        open={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
      />
    </PageWraper>
  );
};

export default ContractsInvoicingPage;

