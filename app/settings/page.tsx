"use client";

import { useRouter } from "next/navigation";

import { SettingsPanel } from "@/components/menu/settings/SettingsPanel";
import { MenuButton } from "@/components/MenuButton";

export default function SettingsPage() {
  const router = useRouter();

  return (
    <main className="main-menu min-h-screen">
      <div className="office-background fixed inset-0" />

      <div className="menu-vignette fixed inset-0" />

      <div className="crt-overlay pointer-events-none fixed inset-0" />

      <div className="scanlines pointer-events-none fixed inset-0" />

      <div className="relative z-10 min-h-screen px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto w-full max-w-2xl">
          {/* Header */}

          <header className="mb-10">
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-[var(--ui-text-subtle)]">
              SYSTEM // SETTINGS
            </p>

            <h1 className="mt-3 font-mono text-3xl uppercase tracking-[0.15em] text-[var(--ui-text)] sm:text-5xl">
              Settings
            </h1>

            <div className="mt-5 h-px w-16 bg-[var(--ui-border-strong)]" />
          </header>

          <SettingsPanel />

          {/* Back */}

          <div className="mt-8">
            <MenuButton onClick={() => router.push("/")}>
              Back
            </MenuButton>
          </div>
        </div>
      </div>
    </main>
  );
}
