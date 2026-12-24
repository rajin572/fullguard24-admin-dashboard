import {
  SF_BTN_PRIMARY,
  SF_BTN_SECONDARY,
  SF_WIZARD_INPUT,
  SF_WIZARD_SELECT,
} from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { cn } from "@/lib/utils";

export const RS_CARD = "bg-[#10192c] border border-[#1f2d46] rounded-xl overflow-hidden";
export const RS_TITLE = "text-[13px] font-semibold leading-tight text-white";
export const RS_MUTED = "text-[11px] leading-tight text-slate-500";
export const RS_TEXT = "text-[13px] text-slate-300";

export const RS_TABLE_HEADER_ROW = "bg-[#070d20] hover:bg-[#070d20] border-b border-[#1f2d46]";
export const RS_TABLE_ROW = "border-b border-[#1f2d46] last:border-b-0 hover:bg-white/[0.02]";
export const RS_TABLE =
  "[&_th]:h-[34px] [&_th]:py-0 [&_th]:px-2.5 [&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-400 [&_td]:px-2.5 [&_td]:py-2.5";

export const RS_BADGE_GREEN =
  "inline-flex items-center rounded-xs border border-[#048465] bg-[#063f35] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#00d199]";
export const RS_BADGE_RED =
  "inline-flex items-center rounded-xs border border-[#7a1c34] bg-[#63172d] px-1 py-0.5 text-[10px] font-semibold uppercase text-[#ff5267]";
export const RS_BADGE_BLUE =
  "inline-flex items-center rounded-xs border border-[#1f5f8a] bg-[#0a2236] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#58a6e8]";
export const RS_BADGE_CYAN =
  "inline-flex items-center rounded-xs border border-[#007991] bg-[#063a47] px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-tight text-[#00cde8]";

export const RS_BTN_GREEN = cn(SF_BTN_PRIMARY, "h-7 gap-1 border border-[#04a07b] bg-[#008c6a] hover:bg-[#00a07a]");
export const RS_BTN_RED = cn(SF_BTN_PRIMARY, "h-7 gap-1 px-3 bg-[#f31331] hover:bg-[#ff2f4b]");
export const RS_BTN_DARK = cn(SF_BTN_SECONDARY, "h-7 px-2.5");

export const RS_TABS = "rounded-xl border border-[#26354d] bg-[#111a2d] p-1 gap-0";
export const RS_TAB_ITEM = "h-[27px] rounded-lg px-[13px] py-0 text-[13px] font-medium whitespace-nowrap";
export const RS_TAB_ACTIVE = "bg-[#08a3c8] text-white shadow-none";
export const RS_TAB_INACTIVE = "text-slate-400 hover:text-white";

export const RS_FIELD = "gap-1.5";
export const RS_INPUT = cn(SF_WIZARD_INPUT, "text-[13px]! placeholder:text-slate-500!");
export const RS_SELECT = cn(SF_WIZARD_SELECT, "px-2.5! gap-1! text-[13px]! tracking-tight data-placeholder:text-slate-500!");
export const RS_TEXTAREA =
  "py-2! px-2.5! rounded-md! bg-[#05091b]! border-[#2b3b54]! text-slate-200! text-[13px]! leading-[17px]! placeholder:text-slate-500! shadow-none! resize-none focus-visible:border-[#08a4cb]!";
export const RS_CHECKBOX =
  "size-3.5 rounded-[3px] border-white bg-white shadow-none data-[state=checked]:border-[#1f7aff] data-[state=checked]:bg-[#1f7aff] data-[state=checked]:text-white [&_svg]:size-3";
