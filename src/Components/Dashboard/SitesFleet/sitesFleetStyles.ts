/**
 * Shared Tailwind class tokens for the Sites & Fleet Scope module.
 * Colours are sampled directly from the approved design screens so every
 * modal, tab, form and table stays visually identical.
 */

// ---------- Surfaces ----------
export const SF_MODAL =
  "bg-[#111a2d] border border-[#3a506d] text-white p-0 gap-0 overflow-hidden rounded-3xl shadow-2xl";
export const SF_PANEL = "bg-[#05091b] border border-[#25344c] rounded-xl";
export const SF_PANEL_ELEVATED = "bg-[#142036] border border-[#26354e] rounded-xl";
export const SF_DIVIDER = "border-[#253249]";

// ---------- Tabs (ReuseTabs overrides) ----------
export const SF_TABS_CONTAINER = "flex flex-wrap items-center gap-1 rounded-none bg-transparent p-0";
export const SF_TAB_ITEM = "px-3.5 py-2 text-sm font-medium";
export const SF_TAB_ACTIVE = "bg-[#08a4cb] text-white shadow-none";
export const SF_TAB_INACTIVE = "text-slate-200 hover:text-white hover:bg-white/5";

// ---------- Buttons ----------
export const SF_BTN_PRIMARY =
  "h-8 px-3 rounded-md bg-[#08a4cb] hover:bg-[#0bb3dc] text-white text-xs font-semibold shadow-none";
export const SF_BTN_SECONDARY =
  "h-8 px-3 rounded-md bg-[#172337] hover:bg-[#1e2c44] border border-[#26364e] text-white hover:text-white text-xs font-semibold shadow-none";
export const SF_BTN_CYAN_OUTLINE =
  "h-8 px-3 rounded-md bg-[#07465a] hover:bg-[#0a5870] border border-[#007991] text-[#37d4ef] hover:text-[#5ee0f5] text-xs font-semibold shadow-none";
export const SF_BTN_ORANGE =
  "h-8 px-3 rounded-md bg-[#ef8310] hover:bg-[#ff9d17] text-white text-xs font-semibold shadow-none";

// ---------- Badges ----------
export const SF_BADGE_CYAN =
  "inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#063849] border border-[#006d83] text-[#00bbd4]";
export const SF_BADGE_EMERALD =
  "inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#064034] border border-[#016d55] text-[#00d199]";
export const SF_BADGE_EMERALD_OUTLINE =
  "inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded border border-[#018c6e] text-[#00db9e]";
export const SF_BADGE_AMBER =
  "inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#473600] border border-[#806000] text-[#f4ba1a]";
export const SF_BADGE_RED =
  "inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#491327] border border-[#721b31] text-[#ff5871]";
export const SF_CHIP =
  "inline-flex items-center gap-1 rounded-md bg-[#152136] border border-[#29364c] text-slate-200";

// ---------- Text colours ----------
export const SF_TEXT_CYAN = "text-[#00cde8]";
export const SF_TEXT_EMERALD = "text-[#00d199]";
export const SF_TEXT_AMBER = "text-[#f5b000]";

// ---------- Wizard form controls (Add Community) ----------
export const SF_WIZARD_LABEL = "text-[10px] font-semibold text-white";
export const SF_WIZARD_INPUT =
  "h-[34px]! py-0! px-3! rounded-md! bg-[#05091b]! border-[#2b3b54]! text-slate-200! text-sm! placeholder:text-slate-300/90! focus-visible:border-[#08a4cb]!";
export const SF_WIZARD_SELECT =
  "h-[34px]! py-0! px-3! rounded-md! bg-[#05091b]! border-[#2b3b54]! text-slate-200! text-sm! shadow-none! [&_svg]:text-slate-200!";

// ---------- Inline drawer forms (Record Qualification, Log Incident, Amendment) ----------
export const SF_INLINE_LABEL = "text-sm font-normal text-slate-300";
export const SF_INLINE_INPUT =
  "h-11! py-0! px-4! rounded-xl! bg-[#111a2d]! border-[#34435c]! text-slate-200! text-sm! placeholder:text-slate-500! focus-visible:border-[#08a4cb]!";
export const SF_INLINE_SELECT =
  "h-11! py-0! px-4! rounded-xl! bg-[#111a2d]! border-[#34435c]! text-slate-200! text-sm! shadow-none! [&_svg]:text-slate-200!";
export const SF_INLINE_TEXTAREA =
  "min-h-[76px]! py-3! px-4! rounded-xl! bg-[#111a2d]! border-[#34435c]! text-slate-200! text-sm! placeholder:text-slate-500! shadow-none! focus-visible:border-[#08a4cb]!";

// Compact variant used inside the Officer → Qualifications credential form
export const SF_COMPACT_LABEL = "text-[10px] font-semibold text-white";
export const SF_COMPACT_INPUT =
  "h-[34px]! py-0! px-3! rounded-md! bg-[#05091b]! border-[#2b3b54]! text-slate-200! text-sm! placeholder:text-slate-400! focus-visible:border-[#08a4cb]!";

// Select dropdown panel
export const SF_SELECT_CONTENT = "bg-[#111a2d] border border-[#2b3b54] text-slate-200";

// Filter controls (search / select) inside tabs
export const SF_FILTER_SELECT_TRIGGER =
  "!h-11 !bg-[#05091b] !border-[#26354e] !text-white !text-sm !rounded-xl !min-w-[140px] w-full";
