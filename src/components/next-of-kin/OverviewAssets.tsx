"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArchiveBoxIcon,
  BanknotesIcon,
  ChartBarIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import { Avatar } from "@/components/quartz/ui/avatar";
import { Button } from "@/components/quartz/ui/button";
import { Chart } from "@/components/quartz/ui/chart";
import { DataList, DataListItem, DataListLabel, DataListValue } from "@/components/quartz/ui/data-list";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/quartz/ui/empty-state";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSet, FieldLegend } from "@/components/quartz/ui/field";
import { FilterBar, FilterBarClear, FilterBarCount, FilterBarSearch, FilterBarSelect } from "@/components/quartz/ui/filter-bar";
import { Input } from "@/components/quartz/ui/input";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemLink, ItemMeta, ItemTitle } from "@/components/quartz/ui/item";
import { Panel, PanelBody, PanelFooter, PanelHeader, PanelMeta, PanelTitle } from "@/components/quartz/ui/panel";
import { Progress, ProgressLabel, ProgressValue } from "@/components/quartz/ui/progress";
import { NativeSelect } from "@/components/quartz/ui/select";
import { Stat, StatDescription, StatValue } from "@/components/quartz/ui/stat";
import { Textarea } from "@/components/quartz/ui/textarea";
import { toast } from "@/components/quartz/ui/toast";
import { VaultPage } from "@/components/next-of-kin/VaultShell";
import { useVault } from "@/components/next-of-kin/VaultState";
import { AssetKind, AssetStatusWord, Money, VaultHeader, VaultStatusBadge } from "@/components/next-of-kin/VaultPrimitives";
import { owner, type Asset, type AssetCategory, type AssetStatus } from "@/lib/next-of-kin-data";

const categories: AssetCategory[] = [
  "Cash and savings",
  "Investments",
  "Retirement",
  "Insurance and cover",
  "Property",
  "Business interests",
  "Vehicles and valuables",
  "Digital assets",
  "Other",
];

const categoryAxisLabels: Record<AssetCategory, string> = {
  "Cash and savings": "Cash",
  Investments: "Invest.",
  Retirement: "Retire.",
  "Insurance and cover": "Cover",
  Property: "Property",
  "Business interests": "Business",
  "Vehicles and valuables": "Vehicles",
  "Digital assets": "Digital",
  Other: "Other",
};

function compactZAR(value: number) {
  const compact = (amount: number) => (Number.isInteger(amount) ? String(amount) : amount.toFixed(1).replace(".", ","));
  if (Math.abs(value) >= 1_000_000) return `R ${compact(value / 1_000_000)}M`;
  if (Math.abs(value) >= 1_000) return `R ${compact(value / 1_000)}K`;
  return `R ${value}`;
}

function attentionCopy(asset: Asset) {
  if (asset.status === "Expiring soon") return "Replace an expiring document";
  if (asset.beneficiaryStatus === "Missing") return "Record beneficiary guidance";
  if (asset.documentCount < 2) return "Add supporting documents";
  return "Review and confirm this record";
}

export function OverviewScreen() {
  const { assets, tasks, valuesHidden } = useVault();
  const total = assets.reduce((sum, asset) => sum + asset.value, 0);
  const complete = assets.filter((asset) => asset.status === "Complete").length;
  const readiness = Math.round((complete / Math.max(assets.length, 1)) * 100);
  const openTasks = tasks.filter((task) => task.status === "Open");
  const highPriorityOpenTasks = openTasks.filter((task) => task.priority === "High").length;
  const attention = assets.filter((asset) => asset.status !== "Complete").slice(0, 4);
  const allocation = categories
    .map((category) => ({ category, value: assets.filter((asset) => asset.category === category).reduce((sum, asset) => sum + asset.value, 0) }))
    .filter((entry) => entry.value > 0);

  return (
    <VaultPage>
      <VaultHeader
        title={`Good morning, ${owner.name.split(" ")[0]}`}
        description="Your family vault is in one place. Start with the records that need your attention."
        action={{ href: "/assets/new", label: "Add asset" }}
      />

      <div role="group" aria-label="Vault summary" className="grid gap-4 md:grid-cols-3">
        <Panel aria-label="Recorded value">
          <PanelHeader>
            <PanelTitle className="flex items-center gap-2"><BanknotesIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Recorded value</span></PanelTitle>
          </PanelHeader>
          <PanelBody className="p-4">
            <Stat size="lg">
              <StatValue><Money value={total} hidden={valuesHidden} /></StatValue>
              <StatDescription>Across {assets.length} recorded assets</StatDescription>
            </Stat>
          </PanelBody>
        </Panel>
        <Panel aria-label="Assets recorded">
          <PanelHeader>
            <PanelTitle className="flex items-center gap-2"><ArchiveBoxIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Assets recorded</span></PanelTitle>
          </PanelHeader>
          <PanelBody className="p-4">
            <Stat size="lg">
              <StatValue>{assets.length}</StatValue>
              <StatDescription>{complete} complete, {assets.length - complete} need attention</StatDescription>
            </Stat>
          </PanelBody>
        </Panel>
        <Panel aria-label="Open tasks">
          <PanelHeader>
            <PanelTitle className="flex items-center gap-2"><ClipboardDocumentCheckIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Open tasks</span></PanelTitle>
          </PanelHeader>
          <PanelBody className="p-4">
            <Stat size="lg">
              <StatValue>{openTasks.length}</StatValue>
              <StatDescription>{highPriorityOpenTasks} high-priority {highPriorityOpenTasks === 1 ? "task" : "tasks"}</StatDescription>
            </Stat>
          </PanelBody>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><ShieldCheckIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Vault readiness</span></PanelTitle><PanelMeta>{readiness}%</PanelMeta></PanelHeader>
          <PanelBody className="gap-5 p-4">
            <Progress value={readiness}>
              <ProgressLabel>{complete} of {assets.length} assets complete</ProgressLabel>
              <ProgressValue />
            </Progress>
            <p className="type-body-sm text-text-2">Readiness reflects whether values, supporting records and family guidance have been reviewed.</p>
          </PanelBody>
          <PanelFooter className="mt-auto"><Button render={<Link href="/tasks" />} variant="secondary">Review tasks</Button></PanelFooter>
        </Panel>

        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><UserGroupIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Family access</span></PanelTitle><PanelMeta>2 people</PanelMeta></PanelHeader>
          <PanelBody>
            <Item>
              <Avatar name="Lerato Mokoena" size="sm" />
              <ItemContent><ItemTitle>Lerato Mokoena</ItemTitle><ItemDescription>Can view selected asset details</ItemDescription></ItemContent>
              <VaultStatusBadge status="Verified" />
            </Item>
            <Item>
              <Avatar name="Thabo Mokoena" size="sm" />
              <ItemContent><ItemTitle>Thabo Mokoena</ItemTitle><ItemDescription>Emergency contact only</ItemDescription></ItemContent>
              <VaultStatusBadge status="Pending" />
            </Item>
          </PanelBody>
          <PanelFooter className="mt-auto"><Button render={<Link href="/trusted-people" />} variant="secondary">Manage access</Button></PanelFooter>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><ExclamationTriangleIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Needs attention</span></PanelTitle><PanelMeta>{attention.length} records</PanelMeta></PanelHeader>
          <PanelBody>
            {attention.map((asset) => (
              <Item key={asset.id}>
                <ItemContent>
                  <ItemTitle><ItemLink href={`/assets/${asset.id}`}>{asset.name}</ItemLink></ItemTitle>
                  <ItemDescription>{attentionCopy(asset)}</ItemDescription>
                </ItemContent>
                <ItemMeta>{asset.updatedAt}</ItemMeta>
                <AssetStatusWord status={asset.status} />
              </Item>
            ))}
          </PanelBody>
          <PanelFooter className="mt-auto"><Button render={<Link href="/assets" />} variant="secondary">View all assets</Button></PanelFooter>
        </Panel>

        <Chart
          type="bar"
          frame="panel"
          label="Recorded value by category"
          title={<span className="flex items-center gap-2"><ChartBarIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Recorded value by category</span></span>}
          data={allocation}
          xKey="category"
          series={["value"]}
          xAxisFormat={(value) => categoryAxisLabels[value as AssetCategory]}
          xLabelMin={56}
          config={{ value: { label: "Recorded value" }, category: { label: "Category" } }}
          fill={0.54}
          height={260}
          valueFormat={compactZAR}
        />
      </div>
    </VaultPage>
  );
}

export function AssetsScreen() {
  const { assets, valuesHidden } = useVault();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const filtered = useMemo(() => assets.filter((asset) => {
    const query = search.trim().toLowerCase();
    return (!query || `${asset.name} ${asset.provider} ${asset.reference}`.toLowerCase().includes(query))
      && (!category || asset.category === category)
      && (!status || asset.status === status);
  }), [assets, category, search, status]);
  const hasFilters = Boolean(search || category || status);

  return (
    <VaultPage>
      <VaultHeader title="Assets" description="Keep a clear, private inventory of what exists, where it is held and what your family may need." action={{ href: "/assets/new", label: "Add asset" }} />
      <FilterBar>
        <FilterBarSearch value={search} onValueChange={setSearch} placeholder="Search assets" />
        <FilterBarSelect label="Category" value={category} onValueChange={setCategory} showAllOption options={categories.map((value) => ({ value, label: value, count: assets.filter((asset) => asset.category === value).length }))} />
        <FilterBarSelect label="Status" value={status} onValueChange={setStatus} showAllOption options={["Complete", "Incomplete", "Needs review", "Expiring soon"].map((value) => ({ value, label: value, count: assets.filter((asset) => asset.status === value).length }))} />
        {hasFilters ? <FilterBarClear onClick={() => { setSearch(""); setCategory(null); setStatus(null); }} /> : null}
        <FilterBarCount shown={filtered.length} total={assets.length} noun="assets" />
      </FilterBar>

      {filtered.length ? (
        <ItemGroup>
          {filtered.map((asset) => (
            <Item key={asset.id}>
              <ItemContent>
                <ItemTitle className="flex flex-wrap items-center gap-2">
                  <span>{asset.name}</span>
                  <span className="inline-flex shrink-0 items-center gap-1">
                    <AssetKind category={asset.category} />
                    <AssetStatusWord status={asset.status} />
                  </span>
                </ItemTitle>
                <ItemDescription>{asset.provider}, {asset.reference}</ItemDescription>
              </ItemContent>
              <ItemMeta><Money value={asset.value} hidden={valuesHidden} /></ItemMeta>
              <ItemActions><Button render={<Link href={`/assets/${asset.id}`} />} variant="ghost" size="sm">View</Button></ItemActions>
            </Item>
          ))}
        </ItemGroup>
      ) : (
        <Empty reason="no-results">
          <EmptyHeader><EmptyTitle>No assets match</EmptyTitle><EmptyDescription>Try a broader search or clear the filters.</EmptyDescription></EmptyHeader>
          <EmptyContent><Button variant="secondary" onClick={() => { setSearch(""); setCategory(null); setStatus(null); }}>Clear filters</Button></EmptyContent>
        </Empty>
      )}
    </VaultPage>
  );
}

export function AssetDetailScreen({ id }: { id: string }) {
  const { assets, valuesHidden } = useVault();
  const asset = assets.find((item) => item.id === id);
  if (!asset) {
    return <VaultPage><Empty reason="empty"><EmptyHeader><EmptyTitle>Asset not found</EmptyTitle><EmptyDescription>This record may have been removed from the local prototype.</EmptyDescription></EmptyHeader><EmptyContent><Button render={<Link href="/assets" />}>Back to assets</Button></EmptyContent></Empty></VaultPage>;
  }

  return (
    <VaultPage>
      <VaultHeader title={asset.name} description={`${asset.provider}, updated ${asset.updatedAt}`} action={{ href: "/assets", label: "All assets" }} />
      <div className="flex flex-wrap items-center gap-2"><AssetKind category={asset.category} /><AssetStatusWord status={asset.status} /></div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><DocumentTextIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Record details</span></PanelTitle><PanelMeta>{asset.reference}</PanelMeta></PanelHeader>
          <PanelBody className="p-4">
            <DataList>
              <DataListItem><DataListLabel>Recorded value</DataListLabel><DataListValue><Money value={asset.value} hidden={valuesHidden} /></DataListValue></DataListItem>
              <DataListItem><DataListLabel>Ownership</DataListLabel><DataListValue>{asset.ownership}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Value confidence</DataListLabel><DataListValue>{asset.verified}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Beneficiary record</DataListLabel><DataListValue>{asset.beneficiaryStatus}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Documents</DataListLabel><DataListValue>{asset.documentCount}</DataListValue></DataListItem>
            </DataList>
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><HeartIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Family guidance</span></PanelTitle></PanelHeader>
          <PanelBody className="p-4"><p className="type-body text-text-2">{asset.notes}</p></PanelBody>
          <PanelFooter><Button onClick={() => toast.success("Review task created")}>Create review task</Button></PanelFooter>
        </Panel>
      </div>
      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><UserGroupIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Beneficiaries</span></PanelTitle><PanelMeta>{asset.beneficiaries.length}</PanelMeta></PanelHeader>
        <PanelBody>
          {asset.beneficiaries.length ? asset.beneficiaries.map((person) => (
            <Item key={person.id}>
              <Avatar name={person.name} size="sm" />
              <ItemContent><ItemTitle>{person.name}</ItemTitle><ItemDescription>{person.relationship}</ItemDescription></ItemContent>
              <ItemMeta>{person.allocation}% allocation</ItemMeta>
              <VaultStatusBadge status={person.status} />
            </Item>
          )) : <div className="p-4 type-body-sm text-text-2">No beneficiary applies to this record. Keep ownership and estate guidance current.</div>}
        </PanelBody>
      </Panel>
    </VaultPage>
  );
}

export function AddAssetScreen() {
  const router = useRouter();
  const { addAsset } = useVault();
  const [name, setName] = useState("");
  const [provider, setProvider] = useState("");
  const [category, setCategory] = useState<AssetCategory>("Cash and savings");
  const [value, setValue] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !name.trim();

  const save = () => {
    setSubmitted(true);
    if (!name.trim()) return;
    const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "asset"}-${Date.now()}`;
    const asset: Asset = {
      id,
      name: name.trim(),
      category,
      provider: provider.trim() || "Provider not recorded",
      value: Number(value) || 0,
      status: "Incomplete" as AssetStatus,
      verified: value ? "Estimated" : "Incomplete",
      reference: "Reference not recorded",
      updatedAt: "28 November 2026",
      beneficiaryStatus: "Missing",
      documentCount: 0,
      ownership: "Not recorded",
      notes: notes.trim() || "Add guidance for your family.",
      beneficiaries: [],
    };
    addAsset(asset);
    toast.success("Asset saved to this device");
    router.push(`/assets/${id}`);
  };

  return (
    <VaultPage>
      <VaultHeader title="Add an asset" description="Record enough to identify the asset safely. You can add documents and beneficiary details later." />
      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><ClipboardDocumentListIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Asset record</span></PanelTitle><PanelMeta>Stored locally</PanelMeta></PanelHeader>
        <PanelBody className="p-4 sm:p-6">
          <FieldSet>
            <FieldLegend>Core details</FieldLegend>
            <FieldDescription>Do not enter full account numbers or passwords in this prototype.</FieldDescription>
            <FieldGroup>
              <Field invalid={invalid}>
                <FieldLabel htmlFor="asset-name">Asset name</FieldLabel>
                <Input id="asset-name" value={name} onValueChange={setName} placeholder="e.g. Tax-free savings account" aria-invalid={invalid || undefined} />
                {invalid ? <FieldError>Name is required.</FieldError> : null}
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-category">Category</FieldLabel>
                <NativeSelect id="asset-category" value={category} onChange={(event) => setCategory(event.currentTarget.value as AssetCategory)}>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </NativeSelect>
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-provider">Provider or institution</FieldLabel>
                <Input id="asset-provider" value={provider} onValueChange={setProvider} placeholder="e.g. Ubuntu Mutual Bank" />
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-value">Estimated value in rand</FieldLabel>
                <Input id="asset-value" inputMode="numeric" value={value} onValueChange={setValue} placeholder="0" />
                <FieldDescription>Leave this blank if you would rather record the asset first.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-notes">Family guidance</FieldLabel>
                <Textarea id="asset-notes" value={notes} onValueChange={setNotes} limit={320} placeholder="What would a trusted person need to know?" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </PanelBody>
        <PanelFooter>
          <Button render={<Link href="/assets" />} variant="secondary">Cancel</Button>
          <Button onClick={save}>Save asset</Button>
        </PanelFooter>
      </Panel>
    </VaultPage>
  );
}

export function OverviewLoadingScreen() {
  return <VaultPage><VaultHeader title="Preparing your vault" description="Loading your local prototype records." /><Panel><PanelBody className="p-6"><Progress value={40}><ProgressLabel>Loading dashboard</ProgressLabel><ProgressValue /></Progress></PanelBody></Panel></VaultPage>;
}
