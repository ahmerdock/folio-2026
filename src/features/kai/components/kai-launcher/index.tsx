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
        className="fixed right-4 bottom-4 z-90 flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#e8ff76]/35 bg-[rgba(12,12,12,0.88)] pr-4 pl-2 text-xs font-medium tracking-[0.14em] text-[#e8ff76] uppercase shadow-[0_0_24px_rgba(232,255,118,0.22)] backdrop-blur-[6px] transition-[box-shadow,border-color] hover:border-[#e8ff76]/70 hover:shadow-[0_0_32px_rgba(232,255,118,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8ff76] max-sm:pr-2 sm:right-6 sm:bottom-6"
      >
        <span
          aria-hidden
          className="relative grid size-8 place-items-center rounded-full border border-[#e8ff76]/50 bg-[radial-gradient(circle,#fde3d6_0%,#d35516_24%,#b63331_48%,#1a0707_76%)] motion-safe:animate-[kai-orb_2.6s_ease-in-out_infinite]"
        />
        <span className="max-sm:sr-only">{LAUNCHER_LABEL}</span>
      </button>
      {open && <KaiModal onClose={close} />}
    </>
  );
}
