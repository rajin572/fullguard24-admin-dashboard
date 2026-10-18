import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ClientsCommunitiesHeader from "@/Components/Dashboard/ClientsCommunities/ClientsCommunitiesHeader";
import ClientsCommunitiesTable from "@/Components/Dashboard/ClientsCommunities/ClientsCommunitiesTable";
import ClientDossierModal from "@/Components/Dashboard/ClientsCommunities/ClientDossierModal";
import OnboardClientModal from "@/Components/Dashboard/ClientsCommunities/OnboardClientModal";
import AmendTermsModal from "@/Components/Dashboard/ClientsCommunities/AmendTermsModal";
import SlaAgreementModal from "@/Components/Dashboard/ClientsCommunities/SlaAgreementModal";
import OtherContractModal from "@/Components/Dashboard/ClientsCommunities/OtherContractModal";
import { DUMMY_CLIENTS_COMMUNITIES } from "@/Components/Dashboard/ClientsCommunities/mockData";
import { IClientCommunityItem, ClientSubscriptionTier } from "@/types";
// import {
//   useGetClientsCommunitiesQuery,
// } from "@/redux/features/clientsCommunities/clientsCommunitiesApi";

const ClientsCommunitiesPage = () => {
  // Modals state
  const [selectedClient, setSelectedClient] = useState<IClientCommunityItem | null>(null);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isOnboardOpen, setIsOnboardOpen] = useState(false);
  const [isAmendOpen, setIsAmendOpen] = useState(false);
  const [isSlaOpen, setIsSlaOpen] = useState(false);
  const [isOtherContractOpen, setIsOtherContractOpen] = useState(false);

  // Verified integration hook prepared for real API
  // TODO: wire to useGetClientsCommunitiesQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching: isFetchingClients } = useGetClientsCommunitiesQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const clients = apiData?.data?.data ?? DUMMY_CLIENTS_COMMUNITIES;
  const activeCount = apiData?.data?.activeAccounts ?? clients.length;
  */

  // Design-only fallback data:
  const isFetching = false;
  const [clients, setClients] = useState<IClientCommunityItem[]>(DUMMY_CLIENTS_COMMUNITIES);
  const activeCount = clients.length;

  const handleViewDossier = (client: IClientCommunityItem) => {
    setSelectedClient(client);
    setIsDossierOpen(true);
  };

  const handleOpenAmendTerms = (client: IClientCommunityItem) => {
    setSelectedClient(client);
    setIsAmendOpen(true);
  };

  const handleOpenSlaAgreement = (client: IClientCommunityItem) => {
    setSelectedClient(client);
    setIsSlaOpen(true);
  };

  const handleOpenOtherContract = (client: IClientCommunityItem) => {
    setSelectedClient(client);
    setIsOtherContractOpen(true);
  };

  return (
    <PageWraper className="space-y-5 bg-[#030712] min-h-screen text-slate-100 p-4 md:p-6">
      {/* Header with active accounts count and onboard action */}
      <ClientsCommunitiesHeader
        activeCount={activeCount}
        onOnboardClient={() => setIsOnboardOpen(true)}
      />

      {isFetching ? (
        <div className="py-24 flex justify-center">
          <SpinLoader />
        </div>
      ) : (
        <div className="space-y-4">
          <ClientsCommunitiesTable
            clients={clients}
            onViewDossier={handleViewDossier}
            onOpenOtherContract={handleOpenOtherContract}
            onOpenAmendTerms={handleOpenAmendTerms}
            onOpenSlaAgreement={handleOpenSlaAgreement}
          />
        </div>
      )}

      {/* Main Client Dossier Modal */}
      <ClientDossierModal
        open={isDossierOpen}
        onClose={() => {
          setIsDossierOpen(false);
          setSelectedClient(null);
        }}
        client={selectedClient}
        onAmendTerms={(client) => handleOpenAmendTerms(client)}
        onViewSlaAgreement={(client) => handleOpenSlaAgreement(client)}
        onViewOtherContract={(client) => handleOpenOtherContract(client)}
      />

      {/* Onboard Client Modal */}
      <OnboardClientModal
        open={isOnboardOpen}
        onClose={() => setIsOnboardOpen(false)}
        onSuccess={(values) => {
          const newRetainerNum = parseInt(values.monthlyContractRetainer.replace(/\D/g, "")) || 3800000;
          const newRetainerFormatted = `$${(newRetainerNum / 1000000).toFixed(2)}M JMD`;
          const newGuards = parseInt(values.guardsAllocated) || 14;
          const newSla = `${values.targetSlaCovenant}%`;

          let parsedTier: ClientSubscriptionTier = "SOVEREIGN";
          if (values.subscriptionTier.toUpperCase().includes("FORTRESS")) {
            parsedTier = "FORTRESS";
          } else if (values.subscriptionTier.toUpperCase().includes("STANDARD")) {
            parsedTier = "STANDARD VANGUARD";
          }

          const newClient: IClientCommunityItem = {
            _id: `client-${Date.now()}`,
            communityName: values.communityName,
            legalEntity: values.legalEntity,
            subscriptionTier: parsedTier,
            activeGuards: newGuards,
            monthlyBillingJmd: newRetainerFormatted,
            monthlyRetainerRaw: newRetainerNum,
            slaCompliance: newSla,
            slaComplianceRaw: parseFloat(values.targetSlaCovenant) || 99,
            accountStanding: "Good Standing",
            contacts: [
              {
                _id: `ct-${Date.now()}`,
                name: values.contactName || "Liaison Officer",
                role: values.contactRole || "President, Executive Committee",
                phone: values.contactPhone,
                email: values.contactEmail || "contact@community.org",
              },
            ],
            serviceScope: [
              "Resident + Guard Mobile Suite",
              "QR Visitor FastGate",
              "Instant Resident SOS & Guard Panic Dispatch",
              "Maintenance Work Orders",
              "Dues & Fee Processing Engine",
            ],
          };

          setClients((prev) => [newClient, ...prev]);
        }}
      />

      {/* Amend Terms Sub-modal */}
      <AmendTermsModal
        open={isAmendOpen}
        onClose={() => setIsAmendOpen(false)}
        client={selectedClient}
        onSuccess={(updated) => {
          if (!selectedClient) return;
          const updatedRetainerNum = parseInt(updated.monthlyContractRetainer.replace(/\D/g, "")) || selectedClient.monthlyRetainerRaw;
          const updatedRetainerFormatted = `$${(updatedRetainerNum / 1000000).toFixed(2)}M JMD`;
          const updatedGuards = parseInt(updated.guardsAllocated) || selectedClient.activeGuards;
          const updatedSla = `${updated.targetSlaCovenant}%`;

          setClients((prev) =>
            prev.map((c) =>
              c._id === selectedClient._id
                ? {
                    ...c,
                    subscriptionTier: updated.subscriptionTier as ClientSubscriptionTier,
                    monthlyRetainerRaw: updatedRetainerNum,
                    monthlyBillingJmd: updatedRetainerFormatted,
                    activeGuards: updatedGuards,
                    slaCompliance: updatedSla,
                    slaComplianceRaw: parseFloat(updated.targetSlaCovenant) || c.slaComplianceRaw,
                  }
                : c
            )
          );

          setSelectedClient((prev) =>
            prev
              ? {
                  ...prev,
                  subscriptionTier: updated.subscriptionTier as ClientSubscriptionTier,
                  monthlyRetainerRaw: updatedRetainerNum,
                  monthlyBillingJmd: updatedRetainerFormatted,
                  activeGuards: updatedGuards,
                  slaCompliance: updatedSla,
                  slaComplianceRaw: parseFloat(updated.targetSlaCovenant) || prev.slaComplianceRaw,
                }
              : null
          );
        }}
      />

      {/* SLA Agreement Sub-modal */}
      <SlaAgreementModal
        open={isSlaOpen}
        onClose={() => setIsSlaOpen(false)}
        client={selectedClient}
      />

      {/* Other Contract Sub-modal */}
      <OtherContractModal
        open={isOtherContractOpen}
        onClose={() => setIsOtherContractOpen(false)}
        client={selectedClient}
        onSuccess={(contract) => {
          if (!selectedClient) return;
          setClients((prev) =>
            prev.map((c) =>
              c._id === selectedClient._id
                ? {
                    ...c,
                    otherContracts: [...(c.otherContracts || []), contract],
                  }
                : c
            )
          );
          setSelectedClient((prev) =>
            prev
              ? {
                  ...prev,
                  otherContracts: [...(prev.otherContracts || []), contract],
                }
              : null
          );
        }}
      />
    </PageWraper>
  );
};

export default ClientsCommunitiesPage;

