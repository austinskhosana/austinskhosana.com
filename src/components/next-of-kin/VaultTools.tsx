"use client";

import dynamic from "next/dynamic";
import { useState, type CSSProperties } from "react";
import {
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  EyeSlashIcon,
  LightBulbIcon,
  PaperAirplaneIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { ChromeButton } from "@/components/evil-buttons/chrome-button";
import {
  Conversation,
  ConversationContent,
  ConversationItem,
  ConversationProvider,
  ConversationViewport,
} from "@/components/quartz/ai/conversation";
import { AgentTurn, Message, MessageBubble, MessageBubbleContent, MessageContent, MessageHeader, MessageTime } from "@/components/quartz/ai/message";
import { PromptInput, type PromptValue } from "@/components/quartz/ai/prompt-input";
import { Response } from "@/components/quartz/ai/response";
import {
  AttachmentDrop,
  AttachmentDropDescription,
  AttachmentDropTitle,
  AttachmentDropTrigger,
} from "@/components/quartz/ui/attachment";
import { Avatar } from "@/components/quartz/ui/avatar";
import { Button } from "@/components/quartz/ui/button";
import { Dialog, DialogAction, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/quartz/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/quartz/ui/field";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMeta, ItemTitle } from "@/components/quartz/ui/item";
import { Panel, PanelBody, PanelHeader, PanelMeta, PanelTitle } from "@/components/quartz/ui/panel";
import { Progress, ProgressLabel, ProgressValue } from "@/components/quartz/ui/progress";
import { NativeSelect } from "@/components/quartz/ui/select";
import { toast } from "@/components/quartz/ui/toast";
import { SlidingTabs } from "@/components/ui/sliding-tabs";
import { VaultHeader, VaultStatusBadge } from "@/components/next-of-kin/VaultPrimitives";
import { VaultPage } from "@/components/next-of-kin/VaultShell";
import {
  cannedAnswers,
  disclaimer,
  documents,
  learningModules,
  suggestedPrompts,
  trustedPeople,
  type DocumentRecord,
  type Permission,
} from "@/lib/next-of-kin-data";
import { liquidMetalFieldMaterial } from "@/lib/liquid-metal";

const LiquidMetal = dynamic(
  () =>
    import("@paper-design/shaders-react").then((module) => module.LiquidMetal),
  { ssr: false },
);

export function DocumentsScreen() {
  const [localFiles, setLocalFiles] = useState<string[]>([]);
  const [uploadError, setUploadError] = useState("");
  const [documentView, setDocumentView] = useState("all");
  const allDocuments: DocumentRecord[] = [
    ...localFiles.map((name, index): DocumentRecord => ({
      id: `local_${index}`,
      name,
      category: "Local upload",
      issueDate: "Added just now",
      status: "Current",
      type: "Document",
    })),
    ...documents,
  ];

  return (
    <VaultPage>
      <VaultHeader title="Documents" description="Keep supporting records beside the assets they explain. Uploads in this prototype remain on this device." />
      <AttachmentDrop
        variant="zone"
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
        maxSize={10 * 1024 * 1024}
        onFiles={(files) => {
          setLocalFiles((current) => [...files.map((file) => file.name), ...current]);
          setUploadError("");
          toast.success(`${files.length} document${files.length === 1 ? "" : "s"} added locally`);
        }}
        onReject={() => setUploadError("Use a PDF, image or document smaller than 10 MB.")}
      >
        <AttachmentDropTitle>Add supporting documents</AttachmentDropTitle>
        <AttachmentDropDescription>PDF, image or document, up to 10 MB</AttachmentDropDescription>
        <AttachmentDropTrigger>Choose files</AttachmentDropTrigger>
      </AttachmentDrop>
      {uploadError ? <p role="alert" className="type-body-sm text-fail-text">{uploadError}</p> : null}

      <div className="flex flex-col gap-3">
        <SlidingTabs
          id="document-views"
          ariaLabel="Document views"
          tabs={[
            { id: "all", label: "All documents" },
            { id: "attention", label: "Needs attention" },
          ]}
          value={documentView}
          onChange={setDocumentView}
        />
        {documentView === "all" ? (
          <div
            id="document-views-panel-all"
            role="tabpanel"
            aria-labelledby="document-views-tab-all"
          >
          <ItemGroup>
            {allDocuments.map((document) => (
              <Item key={document.id}>
                <ItemContent>
                  <ItemTitle>{document.name}</ItemTitle>
                  <ItemDescription>{document.category}</ItemDescription>
                </ItemContent>
                <ItemMeta>{document.issueDate}</ItemMeta>
                <VaultStatusBadge status={document.status} />
                <ItemActions><Button variant="ghost" size="sm" onClick={() => toast("Preview is simulated in this prototype")}>Preview</Button></ItemActions>
              </Item>
            ))}
          </ItemGroup>
          </div>
        ) : (
          <div
            id="document-views-panel-attention"
            role="tabpanel"
            aria-labelledby="document-views-tab-attention"
          >
          <ItemGroup>
            {documents.filter((document) => document.status !== "Current").map((document) => (
              <Item key={document.id}>
                <ItemContent><ItemTitle>{document.name}</ItemTitle><ItemDescription>{document.category}</ItemDescription></ItemContent>
                <VaultStatusBadge status={document.status} />
              </Item>
            ))}
          </ItemGroup>
          </div>
        )}
      </div>
    </VaultPage>
  );
}

const permissionOptions: Permission[] = [
  "Emergency contact only",
  "Can see selected assets exist",
  "Can view selected asset details",
  "Can view selected documents",
  "Full delegated access",
];

export function TrustedPeopleScreen() {
  const [editing, setEditing] = useState<(typeof trustedPeople)[number] | null>(null);
  const [permission, setPermission] = useState<Permission>("Emergency contact only");

  return (
    <VaultPage>
      <VaultHeader title="Trusted people" description="Decide who may know the vault exists and what they can see. Permissions are explicit and revocable." />
      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><ShieldCheckIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Access principles</span></PanelTitle></PanelHeader>
        <PanelBody className="p-4"><p className="type-body text-text-2">A trusted person does not automatically own an asset or become an executor. Access only helps them find the information you choose to share.</p></PanelBody>
      </Panel>
      <ItemGroup>
        {trustedPeople.map((person) => (
          <Item key={person.id}>
            <Avatar name={person.name} size="sm" />
            <ItemContent><ItemTitle>{person.name}</ItemTitle><ItemDescription>{person.relationship}, {person.permission}</ItemDescription></ItemContent>
            <ItemMeta>{person.lastAccess}</ItemMeta>
            <VaultStatusBadge status={person.invitationStatus} />
            <ItemActions><Button variant="ghost" size="sm" onClick={() => { setEditing(person); setPermission(person.permission); }}>Edit access</Button></ItemActions>
          </Item>
        ))}
      </ItemGroup>

      <Panel>
        <PanelHeader><PanelTitle className="flex items-center gap-2"><EyeSlashIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Restricted view example</span></PanelTitle><PanelMeta>Emergency contact</PanelMeta></PanelHeader>
        <PanelBody className="p-4"><p className="type-body-sm text-text-2">An emergency contact sees that instructions exist, but values, references and documents remain hidden.</p></PanelBody>
      </Panel>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => { if (!open) setEditing(null); }}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Edit access for {editing?.name}</DialogTitle>
            <DialogDescription>Choose the least access this person needs.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Field>
              <FieldLabel htmlFor="permission">Permission level</FieldLabel>
              <NativeSelect id="permission" value={permission} onChange={(event) => setPermission(event.currentTarget.value as Permission)}>
                {permissionOptions.map((option) => <option key={option}>{option}</option>)}
              </NativeSelect>
              <FieldDescription>Changes are simulated and reset with prototype data.</FieldDescription>
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
            <DialogAction onClick={() => { toast.success("Permission updated locally"); setEditing(null); }}>Save access</DialogAction>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </VaultPage>
  );
}

type ChatEntry = { id: number; role: "user" | "assistant"; text: string };

export function LearnScreen() {
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [generation, setGeneration] = useState(0);

  const answer = (text: string) => {
    const prompt = text.trim();
    if (!prompt) return;
    const id = generation + 1;
    setGeneration(id);
    const response = cannedAnswers[prompt] ?? "I can explain records already represented in this fictional vault, but I cannot give personalised financial, legal or tax advice. Try asking which vault areas are incomplete or what information a family may need.";
    setEntries((current) => [...current, { id: id * 2, role: "user", text: prompt }, { id: id * 2 + 1, role: "assistant", text: response }]);
  };

  return (
    <VaultPage>
      <div
        className="grid gap-8 lg:min-h-(--learn-stage-height) lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end"
        style={{
          "--learn-stage-height": "calc(100dvh - var(--topbar) - var(--space-6) - var(--space-6))",
        } as CSSProperties}
      >
        <ConversationProvider status="idle">
          <section aria-label="Vault guide" className="flex min-w-0 flex-col py-10 lg:min-h-(--learn-stage-height) lg:py-6">
            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6">
              {entries.length ? (
                <Conversation className="h-auto max-h-96">
                  <ConversationViewport aria-label="Conversation with the vault guide">
                    <ConversationContent className="min-h-0 py-2">
                      {entries.map((entry) => (
                        <ConversationItem key={entry.id} rowKey={String(entry.id)}>
                          {entry.role === "user" ? (
                            <Message from="user">
                              <MessageContent><MessageHeader>Naledi<MessageTime>Now</MessageTime></MessageHeader><MessageBubble><MessageBubbleContent>{entry.text}</MessageBubbleContent></MessageBubble></MessageContent>
                            </Message>
                          ) : (
                            <AgentTurn name="Vault guide" time="Now"><Response>{entry.text}</Response></AgentTurn>
                          )}
                        </ConversationItem>
                      ))}
                    </ConversationContent>
                  </ConversationViewport>
                </Conversation>
              ) : (
                <div className="flex flex-1 items-center justify-center py-6">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <span className="flex size-10 items-center justify-center rounded-card bg-raised text-text-1 frame">
                      <ChatBubbleLeftRightIcon aria-hidden="true" className="size-5" />
                    </span>
                    <h1 className="type-heading-lg text-text-1">What would you like to understand?</h1>
                    <p className="max-w-(--measure-short) type-body text-text-2">Ask about an asset, document, beneficiary or next step in your vault.</p>
                  </div>
                </div>
              )}

              <div className="mt-auto rounded-frame bg-(--surface-frame) p-2 frame">
                <div className="relative isolate overflow-hidden rounded-frame bg-pressed p-0.5">
                  <LiquidMetal
                    {...liquidMetalFieldMaterial}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    width="100%"
                    height="100%"
                  />
                  <PromptInput
                    className="relative [--frame-color:transparent]"
                    label="Ask the vault guide"
                    placeholder="Ask about your vault"
                    layout="stacked"
                    generation={generation}
                    renderSendButton={({ blockedReason, disabled, empty, onClick }) => (
                      <ChromeButton
                        aria-label="Send message"
                        className="ml-auto p-0.5 disabled:opacity-100 disabled:grayscale-0"
                        disabled={Boolean(disabled || empty || blockedReason)}
                        interactive
                        onClick={onClick}
                        size="icon"
                        speed={0.8}
                        tone="dark"
                        type="button"
                      >
                        <PaperAirplaneIcon aria-hidden="true" />
                      </ChromeButton>
                    )}
                    onSubmit={(value: PromptValue) => answer(value.serialized)}
                  />
                </div>
                <p className="px-2 pb-3 pt-4 type-body-sm text-text-3">{disclaimer}</p>
              </div>
            </div>
          </section>
        </ConversationProvider>

        <aside aria-label="Learning resources" className="flex min-w-0 flex-col gap-6 lg:self-start">
          <Panel>
            <PanelHeader>
              <PanelTitle className="flex items-center gap-2"><LightBulbIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Suggested questions</span></PanelTitle>
            </PanelHeader>
            <PanelBody>
              {suggestedPrompts.map((prompt) => (
                <div key={prompt} className="py-1 rule-row">
                  <Button variant="ghost" size="default" onClick={() => answer(prompt)} className="w-full justify-start whitespace-normal text-start">
                    <span className="text-wrap">{prompt}</span>
                  </Button>
                </div>
              ))}
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader><PanelTitle className="flex items-center gap-2"><AcademicCapIcon aria-hidden="true" className="size-4 shrink-0" /><span className="truncate">Learning path</span></PanelTitle><PanelMeta>{learningModules.length} modules</PanelMeta></PanelHeader>
            <PanelBody>
              {learningModules.map((module) => (
                <Item key={module.id}>
                  <ItemContent><ItemTitle>{module.title}</ItemTitle><ItemDescription>{module.minutes} min, {module.action}</ItemDescription><Progress value={module.progress}><ProgressLabel>Progress</ProgressLabel><ProgressValue /></Progress></ItemContent>
                </Item>
              ))}
            </PanelBody>
          </Panel>
        </aside>
      </div>
    </VaultPage>
  );
}
