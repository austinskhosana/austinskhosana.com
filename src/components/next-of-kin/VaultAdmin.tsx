"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BellIcon,
  ClipboardDocumentCheckIcon,
  LockClosedIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid";
import { Badge } from "@/components/quartz/ui/badge";
import { Button } from "@/components/quartz/ui/button";
import { Checkbox } from "@/components/quartz/ui/checkbox";
import { DataList, DataListItem, DataListLabel, DataListValue } from "@/components/quartz/ui/data-list";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/quartz/ui/field";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMeta, ItemTitle } from "@/components/quartz/ui/item";
import { Panel, PanelBody, PanelFooter, PanelHeader, PanelMeta, PanelTitle } from "@/components/quartz/ui/panel";
import { Switch } from "@/components/quartz/ui/switch";
import { toast } from "@/components/quartz/ui/toast";
import { VaultHeader, VaultStatusBadge } from "@/components/next-of-kin/VaultPrimitives";
import { VaultPage } from "@/components/next-of-kin/VaultShell";
import { useVault } from "@/components/next-of-kin/VaultState";
import { SlidingTabs } from "@/components/ui/sliding-tabs";
import { activity, disclaimer, owner } from "@/lib/next-of-kin-data";

export function TasksScreen() {
  const { tasks, toggleTask } = useVault();
  const [taskView, setTaskView] = useState("open");
  const open = tasks.filter((task) => task.status === "Open");
  const completed = tasks.filter((task) => task.status === "Completed");

  const taskList = (items: typeof tasks) => (
    <ItemGroup>
      {items.map((task) => (
        <Item key={task.id}>
          <Checkbox
            checked={task.status === "Completed"}
            onCheckedChange={() => {
              toggleTask(task.id);
              toast.success(task.status === "Open" ? "Task completed" : "Task reopened");
            }}
            aria-label={`${task.status === "Open" ? "Complete" : "Reopen"} ${task.title}`}
          />
          <ItemContent><ItemTitle>{task.title}</ItemTitle><ItemDescription>{task.source}{task.assetId ? " · Linked asset" : ""}</ItemDescription></ItemContent>
          <ItemMeta>Due {task.dueDate}</ItemMeta>
          <VaultStatusBadge status={task.priority} />
          {task.assetId ? <ItemActions><Button render={<Link href={`/assets/${task.assetId}`} />} variant="ghost" size="sm">Open asset</Button></ItemActions> : null}
        </Item>
      ))}
    </ItemGroup>
  );

  return (
    <VaultPage>
      <VaultHeader title="Tasks" description="Turn incomplete records into small, practical next steps." />
      <div className="flex flex-col gap-3">
        <SlidingTabs
          id="task-views"
          ariaLabel="Task views"
          tabs={[
            { id: "open", label: "Open", count: open.length },
            { id: "completed", label: "Completed", count: completed.length },
          ]}
          value={taskView}
          onChange={setTaskView}
        />
        {taskView === "open" ? (
          <div id="task-views-panel-open" role="tabpanel" aria-labelledby="task-views-tab-open">
            {taskList(open)}
          </div>
        ) : (
          <div id="task-views-panel-completed" role="tabpanel" aria-labelledby="task-views-tab-completed">
            {taskList(completed)}
          </div>
        )}
      </div>
    </VaultPage>
  );
}

export function ActivityScreen() {
  return (
    <VaultPage>
      <VaultHeader title="Activity" description="A plain-language audit trail of the simulated changes in this vault." />
      <ItemGroup>
        {activity.map((event) => (
          <Item key={event.id}>
            <ItemContent><ItemTitle>{event.title} <Badge kind="run" label={event.type} /></ItemTitle><ItemDescription>{event.description}</ItemDescription></ItemContent>
            <ItemMeta>{event.date}</ItemMeta>
          </Item>
        ))}
      </ItemGroup>
      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><ClipboardDocumentCheckIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Audit scope</span></PanelTitle></PanelHeader>
        <PanelBody className="p-4"><p className="type-body-sm text-text-2">This is sample activity for a frontend prototype. No insurer, bank, employer or public registry has been contacted.</p></PanelBody>
      </Panel>
    </VaultPage>
  );
}

export function SettingsScreen() {
  const [annualReminder, setAnnualReminder] = useState(true);
  const [documentReminder, setDocumentReminder] = useState(true);
  const [securityNotice, setSecurityNotice] = useState(true);

  return (
    <VaultPage>
      <VaultHeader title="Settings" description="Manage profile details, privacy choices and reminders." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><UserCircleIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Profile</span></PanelTitle></PanelHeader>
          <PanelBody className="p-4">
            <DataList>
              <DataListItem><DataListLabel>Name</DataListLabel><DataListValue>{owner.name}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Email</DataListLabel><DataListValue>{owner.email}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Location</DataListLabel><DataListValue>{owner.location}</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Currency</DataListLabel><DataListValue>{owner.currency}</DataListValue></DataListItem>
            </DataList>
          </PanelBody>
          <PanelFooter><Button variant="secondary" onClick={() => toast("Profile editing is not connected in this prototype")}>Edit profile</Button></PanelFooter>
        </Panel>
        <Panel>
          <PanelHeader><PanelTitle className="flex items-center gap-2"><LockClosedIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Privacy and security</span></PanelTitle></PanelHeader>
          <PanelBody className="p-4">
            <DataList>
              <DataListItem><DataListLabel>Storage</DataListLabel><DataListValue>Local browser only</DataListValue></DataListItem>
              <DataListItem><DataListLabel>External connections</DataListLabel><DataListValue>None</DataListValue></DataListItem>
              <DataListItem><DataListLabel>Active session</DataListLabel><DataListValue>Johannesburg, this device</DataListValue></DataListItem>
            </DataList>
          </PanelBody>
        </Panel>
      </div>

      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><BellIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Reminders</span></PanelTitle><PanelMeta>Local preferences</PanelMeta></PanelHeader>
        <PanelBody>
          <Field orientation="horizontal" className="px-4 py-3 rule-row">
            <FieldContent><FieldLabel htmlFor="annual-review">Annual vault review</FieldLabel><FieldDescription>Prompt me to check every recorded asset once a year.</FieldDescription></FieldContent>
            <Switch id="annual-review" checked={annualReminder} onCheckedChange={setAnnualReminder} />
          </Field>
          <Field orientation="horizontal" className="px-4 py-3 rule-row">
            <FieldContent><FieldLabel htmlFor="document-review">Document expiry reminders</FieldLabel><FieldDescription>Surface policies and records before their recorded expiry date.</FieldDescription></FieldContent>
            <Switch id="document-review" checked={documentReminder} onCheckedChange={setDocumentReminder} />
          </Field>
          <Field orientation="horizontal" className="px-4 py-3">
            <FieldContent><FieldLabel htmlFor="security-notice">Security notices</FieldLabel><FieldDescription>Show a notice when a simulated access setting changes.</FieldDescription></FieldContent>
            <Switch id="security-notice" checked={securityNotice} onCheckedChange={setSecurityNotice} />
          </Field>
        </PanelBody>
      </Panel>

      <p className="type-body-sm text-text-3">{disclaimer}</p>
    </VaultPage>
  );
}
