"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { LAUNCHER_ARIA, LAUNCHER_LABEL } from "./kai-launcher.data";

// three.js, the shaders and the HUD load only when the visitor opens Kai.
const loadModal = () => import("../kai-modal");
const KaiModal = dynamic(loadModal, { ssr: false });

export default function KaiLauncher() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={() => void loadModal()}
        onFocus={() => void loadModal()}
        aria-label={LAUNCHER_ARIA}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-bg-luma="dark"
        className="fixed right-4 bottom-4 z-90 flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-lime/35 bg-jet-black/88 pr-4 pl-2 text-xs font-medium tracking-[0.14em] text-lime uppercase shadow-[0_0_24px_color-mix(in_srgb,var(--color-lime)_22%,transparent)] backdrop-blur-[6px] transition-[box-shadow,border-color] hover:border-lime/70 hover:shadow-[0_0_32px_color-mix(in_srgb,var(--color-lime)_40%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime max-sm:pr-2 sm:right-6 sm:bottom-6"
      >
        <span
          aria-hidden
          className="relative grid size-8 place-items-center rounded-full border border-lime/50 bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-ember)_15%,white)_0%,var(--color-ember)_24%,var(--color-primary)_48%,color-mix(in_srgb,var(--color-primary)_10%,var(--color-jet-black))_76%)] motion-safe:animate-[kai-orb_2.6s_ease-in-out_infinite]"
        />
        <span className="max-sm:sr-only">{LAUNCHER_LABEL}</span>
      </button>
      {open && <KaiModal onClose={close} />}
    </>
  );
}
