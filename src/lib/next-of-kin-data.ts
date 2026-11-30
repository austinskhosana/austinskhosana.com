export type AssetCategory =
  | "Cash and savings"
  | "Investments"
  | "Retirement"
  | "Insurance and cover"
  | "Property"
  | "Business interests"
  | "Vehicles and valuables"
  | "Digital assets"
  | "Other";

export type AssetStatus =
  | "Complete"
  | "Incomplete"
  | "Needs review"
  | "Expiring soon"
  | "Archived";

export type User = {
  id: string;
  name: string;
  email: string;
  location: string;
  currency: "ZAR";
  lastReview: string;
};

export type Beneficiary = {
  id: string;
  name: string;
  relationship: string;
  allocation?: number;
  status: "Confirmed" | "Incomplete";
};

export type Asset = {
  id: string;
  name: string;
  category: AssetCategory;
  provider: string;
  value: number;
  status: AssetStatus;
  verified: "Confirmed" | "Estimated" | "Incomplete";
  reference: string;
  updatedAt: string;
  beneficiaryStatus: "Documented" | "Missing" | "Not applicable";
  documentCount: number;
  ownership: string;
  notes: string;
  beneficiaries: Beneficiary[];
};

export type DocumentRecord = {
  id: string;
  name: string;
  category: string;
  assetId?: string;
  issueDate: string;
  expiryDate?: string;
  status: "Current" | "Needs review" | "Expiring soon" | "Processing";
  type: "PDF" | "Image" | "Document";
};

export type Permission =
  | "Emergency contact only"
  | "Can see selected assets exist"
  | "Can view selected asset details"
  | "Can view selected documents"
  | "Full delegated access";

export type TrustedPerson = {
  id: string;
  name: string;
  initials: string;
  relationship: string;
  invitationStatus: "Accepted" | "Pending";
  verificationStatus: "Verified" | "Not started";
  permission: Permission;
  lastAccess: string;
};

export type Task = {
  id: string;
  title: string;
  assetId?: string;
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "Completed";
  source: "Vault review" | "Document" | "You";
};

export type ActivityEvent = {
  id: string;
  type: "Assets" | "Documents" | "Access" | "Tasks" | "Security";
  title: string;
  description: string;
  date: string;
};

export type LearningModule = {
  id: string;
  title: string;
  category: string;
  minutes: number;
  progress: number;
  action: string;
};

export type AIMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
};

export const owner: User = {
  id: "user_naledi",
  name: "Naledi Mokoena",
  email: "naledi@example.com",
  location: "Johannesburg, South Africa",
  currency: "ZAR",
  lastReview: "18 November 2026",
};

const family: Beneficiary[] = [
  {
    id: "ben_lerato",
    name: "Lerato Mokoena",
    relationship: "Spouse",
    allocation: 60,
    status: "Confirmed",
  },
  {
    id: "ben_kamo",
    name: "Kamogelo Mokoena",
    relationship: "Child",
    allocation: 40,
    status: "Confirmed",
  },
];

export const mockAssets: Asset[] = [
  {
    id: "emergency-savings",
    name: "Emergency savings account",
    category: "Cash and savings",
    provider: "Ubuntu Mutual Bank",
    value: 184500,
    status: "Complete",
    verified: "Confirmed",
    reference: "•••• 4821",
    updatedAt: "24 November 2026",
    beneficiaryStatus: "Not applicable",
    documentCount: 2,
    ownership: "Sole owner",
    notes: "Family may use this account for immediate household costs.",
    beneficiaries: [],
  },
  {
    id: "retirement-annuity",
    name: "Retirement annuity",
    category: "Retirement",
    provider: "Thrive Life",
    value: 1240000,
    status: "Needs review",
    verified: "Estimated",
    reference: "RA •••• 9074",
    updatedAt: "4 September 2026",
    beneficiaryStatus: "Documented",
    documentCount: 3,
    ownership: "Sole owner",
    notes: "Review the nomination after the annual contribution statement arrives.",
    beneficiaries: family,
  },
  {
    id: "employer-pension",
    name: "Employer pension fund",
    category: "Retirement",
    provider: "Mahlangu Manufacturing Fund",
    value: 895000,
    status: "Complete",
    verified: "Confirmed",
    reference: "PF •••• 1182",
    updatedAt: "20 November 2026",
    beneficiaryStatus: "Documented",
    documentCount: 4,
    ownership: "Member",
    notes: "Employer benefits contact is recorded in the provider section.",
    beneficiaries: family,
  },
  {
    id: "life-cover",
    name: "Life-cover policy",
    category: "Insurance and cover",
    provider: "Karibu Assurance",
    value: 2500000,
    status: "Expiring soon",
    verified: "Confirmed",
    reference: "LC •••• 6733",
    updatedAt: "12 October 2026",
    beneficiaryStatus: "Documented",
    documentCount: 3,
    ownership: "Policyholder",
    notes: "Premium review is due in January. Keep the claims contact with the schedule.",
    beneficiaries: family,
  },
  {
    id: "primary-residence",
    name: "Primary residence",
    category: "Property",
    provider: "Johannesburg Deeds Registry",
    value: 2850000,
    status: "Incomplete",
    verified: "Estimated",
    reference: "ERF •••• 341",
    updatedAt: "3 July 2026",
    beneficiaryStatus: "Not applicable",
    documentCount: 1,
    ownership: "Joint ownership",
    notes: "Add the latest municipal statement and bond contact details.",
    beneficiaries: [],
  },
  {
    id: "unit-trust",
    name: "Balanced unit-trust investment",
    category: "Investments",
    provider: "Ikhaya Investments",
    value: 426000,
    status: "Complete",
    verified: "Confirmed",
    reference: "UT •••• 2199",
    updatedAt: "26 November 2026",
    beneficiaryStatus: "Not applicable",
    documentCount: 2,
    ownership: "Sole owner",
    notes: "Quarterly statements are saved in Documents.",
    beneficiaries: [],
  },
  {
    id: "vehicle",
    name: "2023 family vehicle",
    category: "Vehicles and valuables",
    provider: "Roadsure Finance",
    value: 410000,
    status: "Needs review",
    verified: "Estimated",
    reference: "VIN •••• 7752",
    updatedAt: "14 August 2026",
    beneficiaryStatus: "Not applicable",
    documentCount: 1,
    ownership: "Financed",
    notes: "Update the settlement value and insurance schedule.",
    beneficiaries: [],
  },
  {
    id: "design-studio",
    name: "Mokoena Design Studio interest",
    category: "Business interests",
    provider: "Mokoena Design Studio (Pty) Ltd",
    value: 780000,
    status: "Incomplete",
    verified: "Estimated",
    reference: "REG •••• 2021",
    updatedAt: "2 June 2026",
    beneficiaryStatus: "Missing",
    documentCount: 1,
    ownership: "70% shareholding",
    notes: "Add the shareholder agreement and accountant contact.",
    beneficiaries: [],
  },
];

export const documents: DocumentRecord[] = [
  {id: "doc_1", name: "Life cover policy schedule.pdf", category: "Policy schedules", assetId: "life-cover", issueDate: "12 January 2026", expiryDate: "12 January 2027", status: "Expiring soon", type: "PDF"},
  {id: "doc_2", name: "Retirement beneficiary nomination.pdf", category: "Beneficiary nominations", assetId: "retirement-annuity", issueDate: "8 May 2024", status: "Needs review", type: "PDF"},
  {id: "doc_3", name: "Unit trust Q3 statement.pdf", category: "Investment statements", assetId: "unit-trust", issueDate: "30 September 2026", status: "Current", type: "PDF"},
  {id: "doc_4", name: "Title deed extract.pdf", category: "Property documents", assetId: "primary-residence", issueDate: "17 February 2022", status: "Current", type: "PDF"},
  {id: "doc_5", name: "Family emergency instructions.docx", category: "Will or estate instructions", issueDate: "18 November 2026", status: "Current", type: "Document"},
];

export const trustedPeople: TrustedPerson[] = [
  {id: "trusted_lerato", name: "Lerato Mokoena", initials: "LM", relationship: "Spouse", invitationStatus: "Accepted", verificationStatus: "Verified", permission: "Can view selected asset details", lastAccess: "18 November 2026"},
  {id: "trusted_thabo", name: "Thabo Mokoena", initials: "TM", relationship: "Brother", invitationStatus: "Pending", verificationStatus: "Not started", permission: "Emergency contact only", lastAccess: "No access yet"},
];

export const initialTasks: Task[] = [
  {id: "task_1", title: "Review retirement beneficiaries", assetId: "retirement-annuity", dueDate: "8 December 2026", priority: "High", status: "Open", source: "Vault review"},
  {id: "task_2", title: "Replace the life-cover schedule", assetId: "life-cover", dueDate: "12 December 2026", priority: "High", status: "Open", source: "Document"},
  {id: "task_3", title: "Add business shareholder agreement", assetId: "design-studio", dueDate: "18 December 2026", priority: "Medium", status: "Open", source: "You"},
  {id: "task_4", title: "Complete the annual vault review", dueDate: "18 November 2026", priority: "Low", status: "Completed", source: "Vault review"},
];

export const activity: ActivityEvent[] = [
  {id: "event_1", type: "Assets", title: "Unit-trust value updated", description: "Naledi updated the estimated value to R426,000.", date: "26 November 2026 at 10:42"},
  {id: "event_2", type: "Documents", title: "Investment statement added", description: "Unit trust Q3 statement.pdf was added as a local simulation.", date: "24 November 2026 at 15:18"},
  {id: "event_3", type: "Access", title: "Trusted person invited", description: "Thabo Mokoena was invited as an emergency contact in this prototype.", date: "21 November 2026 at 09:12"},
  {id: "event_4", type: "Tasks", title: "Annual review completed", description: "The annual vault review task was marked complete.", date: "18 November 2026 at 17:06"},
  {id: "event_5", type: "Security", title: "Prototype session reviewed", description: "Naledi reviewed the simulated Johannesburg session.", date: "18 November 2026 at 16:51"},
];

export const learningModules: LearningModule[] = [
  {id: "life-cover-basics", title: "Understanding life and funeral cover", category: "Insurance", minutes: 6, progress: 75, action: "Review your life-cover policy"},
  {id: "retirement-beneficiaries", title: "Retirement products and beneficiaries", category: "Retirement", minutes: 8, progress: 20, action: "Review your nomination"},
  {id: "asset-inventory", title: "Creating an asset inventory", category: "Vault basics", minutes: 5, progress: 100, action: "Add a missing asset"},
  {id: "family-information", title: "Preparing information for your family", category: "Family", minutes: 7, progress: 0, action: "Add emergency instructions"},
];

export const suggestedPrompts = [
  "Explain my retirement annuity in simple terms.",
  "What information might my family need for this life policy?",
  "Which parts of my vault are incomplete?",
  "What is the difference between a beneficiary and an executor?",
  "Create a checklist for reviewing my insurance records.",
];

export const cannedAnswers: Record<string, string> = {
  "Explain my retirement annuity in simple terms.": "A retirement annuity is a long-term savings product intended to support you after you stop working. Your recorded balance is an estimate, and the provider's current statement is the source to check.\n\n**Why it matters**\nThe beneficiary nomination helps the provider understand who you want considered if you die, but the exact process depends on the product and applicable rules.\n\n**Next action**\nReview the nomination and add the latest annual statement to your vault.\n\nEducational source: Your fictional Thrive Life product summary.",
  "What information might my family need for this life policy?": "Your family may need the provider name, masked policy reference, current policy schedule, claims contact details and beneficiary nomination. They may also need official documents requested by the provider.\n\n**Next action**\nReplace the schedule that expires on 12 January 2027 and confirm the claims contact.",
  "Which parts of my vault are incomplete?": "Three areas need attention: the business interest has no beneficiary note, the property record is missing a recent municipal statement, and the vehicle value has not been reviewed since August.\n\n**Next action**\nStart with the business agreement because it is the least documented record.",
  "What is the difference between a beneficiary and an executor?": "A beneficiary is a person recorded to receive or be considered for an asset or benefit. An executor is the person responsible for administering an estate. The exact authority and process depend on the document, product and applicable law.\n\n**Next action**\nKeep the two roles clearly labelled in your records and ask a qualified professional about your situation.",
  "Create a checklist for reviewing my insurance records.": "1. Check that the provider and policy reference are current.\n2. Add the latest policy schedule.\n3. Review beneficiary details.\n4. Record the claims contact.\n5. Note the next premium or policy review date.\n6. Tell a trusted person where the record exists.\n\n**Next action**\nOpen your life-cover record and replace the expiring schedule.",
};

export const disclaimer =
  "Next of Kin provides general educational information and does not provide financial, legal, tax, insurance, or estate-planning advice.";

export function formatZAR(value: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function categoryKind(category: AssetCategory) {
  const kinds = {
    "Cash and savings": "key",
    Investments: "model",
    Retirement: "deploy",
    "Insurance and cover": "agent",
    Property: "run",
    "Business interests": "agent",
    "Vehicles and valuables": "key",
    "Digital assets": "model",
    Other: "run",
  } as const;
  return kinds[category];
}
