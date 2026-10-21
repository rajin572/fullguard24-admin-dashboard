import React, { useState } from "react";
import { Edit3 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { IRateCardItem } from "@/types";
import { DUMMY_RATE_CARDS } from "../mockData";
import AmendRateScheduleModal from "./AmendRateScheduleModal";
// import { useGetRateCardsQuery } from "@/redux/features/contractsInvoicing/contractsInvoicingApi";

interface RateCardsViewProps {
  rateCards?: IRateCardItem[];
}

const RateCardsView: React.FC<RateCardsViewProps> = ({
  rateCards: propRateCards,
}) => {
  const [isAmendModalOpen, setIsAmendModalOpen] = useState(false);

  // Verified query hook prepared for real API
  // TODO: wire to useGetRateCardsQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetRateCardsQuery();
  const rateCards = apiData?.data?.data ?? propRateCards ?? DUMMY_RATE_CARDS;
  */
  const rateCards = propRateCards ?? DUMMY_RATE_CARDS;

  // We display the 4 standard rate cards shown in Contracts & Invoicing-4.png
  const displayedCards = rateCards.slice(0, 4);

  return (
    <>
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-6 space-y-5">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18233c] pb-4">
          <div>
            <h2 className="text-sm font-semibold text-white tracking-tight">
              Gemini Secure Standard Rate Schedule (Jamaica 2026)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Baseline tariff covenants for residential community security service
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setIsAmendModalOpen(true)}
            className="h-8 px-3 text-xs font-semibold rounded-lg border border-teal-500/40 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 flex items-center gap-1.5 self-start sm:self-auto shadow-none"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Amend Rates
          </Button>
        </div>

        {/* 2x2 Grid of Rate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedCards.map((card) => (
            <div
              key={card._id}
              className="bg-[#070e1e]/60 border border-[#18233c] rounded-xl p-5 hover:border-cyan-800/60 transition-colors"
            >
              <h3 className="text-sm font-bold text-white tracking-tight">
                {card.title}
              </h3>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-sm font-bold font-mono text-cyan-400">
                  {card.rate}
                </span>
                <span className="text-xs text-slate-400 font-normal">
                  {card.unit}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <AmendRateScheduleModal
        open={isAmendModalOpen}
        onClose={() => setIsAmendModalOpen(false)}
      />
    </>
  );
};

export default RateCardsView;

