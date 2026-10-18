import React from "react";
import { Check, Edit, FileText, Phone, Mail, FileSignature } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IClientCommunityItem } from "@/types";

interface ClientDossierModalProps {
  open: boolean;
  onClose: () => void;
  client: IClientCommunityItem | null;
  onAmendTerms: (client: IClientCommunityItem) => void;
  onViewSlaAgreement: (client: IClientCommunityItem) => void;
  onViewOtherContract?: (client: IClientCommunityItem) => void;
}

const ClientDossierModal: React.FC<ClientDossierModalProps> = ({
  open,
  onClose,
  client,
  onAmendTerms,
  onViewSlaAgreement,
  onViewOtherContract,
}) => {
  if (!client) return null;

  const formattedRetainer = client.monthlyRetainerRaw
    ? `$${client.monthlyRetainerRaw.toLocaleString()} JMD`
    : client.monthlyBillingJmd;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/80 uppercase tracking-wider mb-2">
              {client.subscriptionTier} SUBSCRIPTION PACKAGE
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {client.communityName}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {client.legalEntity}
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-2">
        {/* Retainer & SLA Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0b1329] border border-[#18233c] rounded-xl p-5">
          <div>
            <span className="text-[11px] font-medium text-slate-400 block mb-1">
              Monthly Contract Retainer
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
              {formattedRetainer}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-medium text-slate-400 block mb-1">
              Contract SLA Covenants
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
              {client.slaCompliance}
            </div>
          </div>
        </div>

        {/* Executive Council Liaison Contacts */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-4">
            EXECUTIVE COUNCIL LIAISON CONTACTS
          </span>

          <div className="space-y-3.5 divide-y divide-[#18233c]/60">
            {client.contacts.map((contact, idx) => (
              <div
                key={contact._id || idx}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${idx > 0 ? "pt-3.5" : ""
                  }`}
              >
                <div>
                  <h4 className="text-xs font-bold text-white">
                    {contact.name}
                  </h4>
                  <span className="text-xs text-cyan-400 font-medium">
                    {contact.role}
                  </span>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-slate-300 font-mono">
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px] mt-0.5">
                    <Mail className="w-3 h-3 text-slate-500" />
                    <span>{contact.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Purchased Modules & Service Scope */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-3.5">
            PURCHASED MODULES & SERVICE SCOPE
          </span>

          <div className="flex flex-wrap gap-2">
            {client.serviceScope.map((scope, idx) => (
              <div
                key={idx}
                className="bg-[#070e1e] border border-[#18233c] px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs text-slate-300 font-medium"
              >
                <Check className="w-3.5 h-3.5 text-cyan-400 stroke-[2.5]" />
                <span>{scope}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#18233c]">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              onClick={() => onAmendTerms(client)}
              className="h-9 px-3.5 text-xs font-medium rounded-lg border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 flex items-center gap-1.5 shadow-none"
            >
              <Edit className="w-3.5 h-3.5" />
              Amend Terms
            </Button>

            <Button
              type="button"
              onClick={() => onViewSlaAgreement(client)}
              className="h-9 px-3.5 text-xs font-semibold rounded-lg bg-[#6366f1] hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow-md shadow-indigo-950/40"
            >
              <FileText className="w-3.5 h-3.5" />
              View SLA Agreement
            </Button>

            {onViewOtherContract && (
              <Button
                type="button"
                onClick={() => onViewOtherContract(client)}
                className="h-9 px-3.5 text-xs font-medium rounded-lg border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 flex items-center gap-1.5 shadow-none"
              >
                <FileSignature className="w-3.5 h-3.5" />
                Other Contract
              </Button>
            )}
          </div>

          <Button
            type="button"
            onClick={onClose}
            className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
          >
            Close View
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default ClientDossierModal;

