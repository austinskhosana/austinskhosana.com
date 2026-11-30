"use client";

import Link from "next/link";
import { Badge } from "@/components/quartz/ui/badge";
import { Button } from "@/components/quartz/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/quartz/ui/page-header";
import { type AssetStatus, categoryKind, formatZAR } from "@/lib/next-of-kin-data";

type VaultStatusTone = "review" | "verified" | "incomplete" | "pending";

const vaultStatusTones: Record<string, VaultStatusTone | undefined> = {
  Accepted: "verified",
  Complete: "verified",
  Confirmed: "verified",
  Current: "verified",
  "Expiring soon": "review",
  High: "incomplete",
  Incomplete: "incomplete",
  Medium: "review",
  "Needs review": "review",
  Pending: "pending",
  Processing: "pending",
  Verified: "verified",
};

export function VaultHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: { href: string; label: string };
}) {
  return (
    <PageHeader>
      <PageHeaderRow>
        <PageHeaderContent>
          <PageHeaderTitle>{title}</PageHeaderTitle>
          <PageHeaderDescription>{description}</PageHeaderDescription>
        </PageHeaderContent>
        {action ? (
          <PageHeaderActions>
            <Button render={<Link href={action.href} />}>{action.label}</Button>
          </PageHeaderActions>
        ) : null}
      </PageHeaderRow>
    </PageHeader>
  );
}

export function AssetStatusWord({ status }: { status: AssetStatus }) {
  return <VaultStatusBadge status={status} />;
}

export function VaultStatusBadge({ status }: { status: string }) {
  return <Badge data-vault-status={vaultStatusTones[status]}>{status}</Badge>;
}

export function AssetKind({ category }: { category: Parameters<typeof categoryKind>[0] }) {
  return <Badge kind={categoryKind(category)} label={category} />;
}

export function Money({ value, hidden }: { value: number; hidden: boolean }) {
  return <span className="data">{hidden ? "Value hidden" : formatZAR(value)}</span>;
}
