// HUD styling from the theme tokens: lime controls on jet-black glass, and
// quieter charcoal (silver) pills along the bottom.
export const HUD_BUTTON =
  "inline-flex h-11 cursor-pointer items-center rounded-[9px] border border-lime/30 bg-jet-black/72 px-3.5 text-xs text-lime shadow-[0_0_18px_color-mix(in_srgb,var(--color-lime)_8%,transparent)] transition-colors hover:border-lime/60 hover:bg-mist/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-wait disabled:opacity-60";

export const HUD_PILL =
  "cursor-pointer rounded-md border border-charcoal/33 bg-jet-black px-[11px] py-[5px] text-[11px] leading-4 text-charcoal transition-[color,background-color,border-color,box-shadow] duration-200 enabled:hover:bg-charcoal/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-jet-black/55 disabled:text-charcoal/35 disabled:shadow-none";

// Lit glass: a bright edge, a highlight along the top and a soft lime glow.
export const HUD_PILL_ACTIVE =
  "border-[color-mix(in_srgb,var(--color-lime)_50%,white)] bg-lime/28 text-white shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-white)_45%,transparent),inset_0_-8px_14px_color-mix(in_srgb,var(--color-lime)_12%,transparent),0_0_14px_color-mix(in_srgb,var(--color-lime)_45%,transparent)] backdrop-blur-md enabled:hover:bg-lime/34";

// A single line of pills that scrolls sideways on narrow screens. The inner
// row centres itself while it fits; the padding keeps focus rings unclipped.
export const HUD_ROW =
  "w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
export const HUD_ROW_INNER = "mx-auto flex w-max gap-1.5 p-1";

export const HUD_INPUT =
  "h-9 min-w-0 flex-1 rounded-md border border-charcoal/33 bg-jet-black/88 px-3 text-[12px] text-charcoal transition-colors duration-200 placeholder:text-charcoal/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-jet-black/55 disabled:text-charcoal/35 disabled:placeholder:text-charcoal/30";

export const LOCKED_PLACEHOLDER = "available once kai is assembled";

export const HUD_CAPTION = "text-[12px] leading-5 text-charcoal";

export const NO_WEBGL_TEXT =
  "3d view isn't available on this device. you can still ask kai below.";
