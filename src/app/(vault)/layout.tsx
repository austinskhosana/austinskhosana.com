import type { Metadata } from "next";
import "@/components/quartz/styles.css";
import "@/components/next-of-kin/vault-status.css";
import { VaultShell } from "@/components/next-of-kin/VaultShell";
import { VaultStateProvider } from "@/components/next-of-kin/VaultState";
import { QuartzPortalProvider } from "@/lib/quartz/portal";

export const metadata: Metadata = {
  title: "Next of Kin prototype",
  description: "A frontend prototype for organising family financial information.",
};

export default function VaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="quartz min-h-dvh">
      <QuartzPortalProvider>
        <VaultStateProvider>
          <VaultShell>{children}</VaultShell>
        </VaultStateProvider>
      </QuartzPortalProvider>
    </div>
  );
}
