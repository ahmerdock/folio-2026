// HUD styling in the site palette: lime #e8ff76 controls on near-black
// glass, and quieter silver #bbbbbb pills along the bottom.
export const HUD_BUTTON =
  "inline-flex h-11 cursor-pointer items-center rounded-[9px] border border-[#e8ff76]/30 bg-[rgba(12,12,12,0.72)] px-3.5 text-xs text-[#e8ff76] shadow-[0_0_18px_rgba(232,255,118,0.08)] transition-colors hover:border-[#e8ff76]/60 hover:bg-[rgba(28,28,28,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8ff76] disabled:cursor-wait disabled:opacity-60";

export const HUD_PILL =
  "cursor-pointer rounded-md border border-[rgba(187,187,187,0.33)] bg-[#0c0c0c] px-[11px] py-[5px] text-[11px] leading-4 text-[#bbbbbb] transition-[color,background-color,border-color,box-shadow] duration-200 enabled:hover:bg-[rgba(187,187,187,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8ff76] disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-[rgba(10,15,18,0.55)] disabled:text-[#bbbbbb]/35 disabled:shadow-none";

// Lit glass: a bright edge, a highlight along the top and a soft lime glow.
export const HUD_PILL_ACTIVE =
  "border-[#f3ffb8] bg-[rgba(232,255,118,0.28)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-8px_14px_rgba(232,255,118,0.12),0_0_14px_rgba(232,255,118,0.45)] backdrop-blur-md enabled:hover:bg-[rgba(232,255,118,0.34)]";

// A single line of pills that scrolls sideways on narrow screens. The inner
// row centres itself while it fits; the padding keeps focus rings unclipped.
export const HUD_ROW =
  "w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
export const HUD_ROW_INNER = "mx-auto flex w-max gap-1.5 p-1";

export const HUD_INPUT =
  "h-9 min-w-0 flex-1 rounded-md border border-[rgba(187,187,187,0.33)] bg-[rgba(12,12,12,0.88)] px-3 text-[12px] text-[#bbbbbb] transition-colors duration-200 placeholder:text-[#bbbbbb]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8ff76] disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-[rgba(10,15,18,0.55)] disabled:text-[#bbbbbb]/35 disabled:placeholder:text-[#bbbbbb]/30";

export const LOCKED_PLACEHOLDER = "available once kai is assembled";

export const HUD_CAPTION = "text-[12px] leading-5 text-[#bbbbbb]";

export const NO_WEBGL_TEXT =
  "3d view isn't available on this device. you can still ask kai below.";
