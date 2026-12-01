# Next of Kin Frontend Shell PRD

## 1. Purpose

Build a polished, responsive frontend shell for Next of Kin, a financial asset organisation and education product.

The shell should demonstrate how a user can:

- View a consolidated dashboard of financial assets.
- Add and organise asset information.
- Review supporting documents.
- Manage trusted people and simulated access permissions.
- See reminders and recent activity.
- Use a simulated AI education feature to understand financial concepts and identify incomplete information.

This is a presentation-ready product prototype. It is not a production financial platform.

## 2. Source and assumptions

The product direction comes from handwritten concept notes. Mobile reference screens will be supplied separately and should take precedence over assumptions in this document when visual or interaction details conflict.

The notes define Next of Kin as a single source of truth for financial assets that may otherwise be scattered across insurers, banks, retirement providers, property records, and personal documents. They also describe an AI education layer that helps owners and family members understand those assets.

All names, values, policy references, documents, activity, and AI responses in the frontend must be fictional.

## 3. Frontend-only scope

### Build

- Responsive application shell
- Navigation and page layouts
- Reusable design-system components
- Dashboard visualisations
- Asset list and detail views
- Multi-step add-asset interface
- Documents interface
- Trusted-people and permission interfaces
- AI education interface with canned responses
- Tasks, reminders, and activity interfaces
- Settings and security interface
- Empty, loading, partial, success, error, and restricted states
- Local interactions using mock data and client-side state

### Do not build

- Real authentication
- Database or API
- Bank, insurer, or investment integrations
- Real file storage or document processing
- Real email invitations
- Real AI or external model calls
- Payment or financial transactions
- Legal death-verification or asset-release workflows
- Production encryption, audit infrastructure, or compliance systems
- Real financial, tax, insurance, estate, or legal advice

## 4. Prototype goals

- Communicate the product concept clearly within the first minute.
- Demonstrate a coherent end-to-end owner experience.
- Show how complex financial information can become understandable and actionable.
- Demonstrate a scalable design system across dashboard, forms, tables, cards, charts, documents, and AI interactions.
- Provide a realistic frontend that can later be connected to production services.
- Work convincingly across desktop, tablet, and mobile.

## 5. Primary user

The frontend shell should focus on the account owner.

The owner wants to record and understand their financial assets, prepare information for trusted family members, and identify missing or outdated records.

Trusted-person screens are included to demonstrate permissions, but a separate trusted-person portal is not required in this phase.

## 6. Information architecture

Primary navigation:

1. Overview
2. Assets
3. Documents
4. Trusted People
5. Learn with AI
6. Tasks
7. Activity
8. Settings

## 7. Required routes

- `/` or `/overview`
- `/assets`
- `/assets/new`
- `/assets/[id]`
- `/documents`
- `/trusted-people`
- `/learn`
- `/tasks`
- `/activity`
- `/settings`

An optional `/design-system` route may display reusable components and states for portfolio presentation.

## 8. Global application shell

### Desktop

- Persistent left sidebar
- Product logo and name
- Primary navigation with icons and labels
- Profile and settings access
- Main content area with a maximum readable width
- Page heading, description, and primary action
- Optional right-side AI panel on relevant pages

### Tablet

- Collapsible sidebar or compact rail
- Two-column dashboard where space permits
- Reduced table columns

### Mobile

- Compact top bar
- Bottom navigation or menu drawer
- Single-column layouts
- Asset cards instead of wide tables
- Sticky primary action where useful
- Full-screen AI experience
- Short, saveable form steps

## 9. Overview dashboard

The dashboard should answer:

1. What financial assets are recorded?
2. What is their estimated value?
3. What information needs attention?
4. Who has simulated access?
5. What should the user do next?

### Header

- Greeting using a fictional name
- Last review date
- Privacy message such as `Your vault is private`
- Primary action: `Add asset`
- Secondary action: `Ask AI`
- Toggle to hide or reveal monetary values

### Summary cards

- Estimated total asset value
- Total liabilities
- Estimated net position
- Number of assets
- Vault completion percentage
- Trusted people count
- Documents requiring attention

Each monetary card should show:

- Currency
- Fictional amount
- Last updated date
- Status such as `Estimated`, `Confirmed`, or `Incomplete`

### Asset allocation

Show fictional values across:

- Cash and savings
- Investments
- Retirement
- Insurance and cover
- Property
- Business interests
- Vehicles and valuables
- Digital assets
- Other

Use a bar or donut chart with a corresponding text list. Colour must not be the only way categories are identified.

### Vault readiness

Display a completeness score based on recorded information, not financial health.

Example checklist:

- Assets recorded
- Beneficiaries documented
- Supporting documents added
- Provider contact details present
- Trusted person added
- Emergency instructions completed
- Records recently reviewed

### Attention required

Show ranked fictional actions:

- Missing beneficiary information
- Document expiring soon
- Asset value needs review
- Provider contact information missing
- Trusted-person invitation pending

Each item should link to a relevant mock page or open a detail panel.

### Recent activity

Show fictional events such as:

- Retirement annuity updated
- Life-cover document added
- Trusted person invited
- Annual review completed
- Permission changed

### AI education recommendation

Show one personalised learning card based on the mock asset data, such as:

- `What happens to a retirement annuity when you die?`
- `Why beneficiary nominations should be reviewed`
- `What your family may need to make a life-cover claim`

## 10. Assets

### Asset list

Desktop should use a data table. Mobile should use cards.

Columns or card fields:

- Asset name
- Category
- Provider
- Estimated value
- Status
- Last updated
- Beneficiary status
- Document count
- Context menu

Controls:

- Search
- Category filter
- Status filter
- Sort
- Hide or reveal values
- Add asset

### Asset statuses

- Complete
- Incomplete
- Needs review
- Expiring soon
- Archived

### Asset detail

Include:

- Asset summary
- Value and verification status
- Provider and fictional masked reference
- Ownership details
- Beneficiaries
- Supporting documents
- Notes for trusted people
- Simulated access permissions
- Related tasks
- Recent activity
- `Explain this asset` AI action

Use tabs or clearly separated sections without overwhelming the user.

## 11. Add-asset flow

Create a progressive multi-step form:

1. Select category.
2. Enter asset and provider details.
3. Add value and ownership information.
4. Add beneficiary details.
5. Add simulated documents.
6. Configure simulated access.
7. Review and save.

Frontend behaviour:

- Persist drafts in client state or local storage.
- Display progress.
- Validate required fields.
- Explain why sensitive information would be requested.
- Mask policy and account references.
- Allow `I do not know yet` for optional fields.
- Show a success state after saving.
- Add the new mock asset to the local asset list.

## 12. Documents

Display a document library connected to mock assets.

Document categories:

- Policy schedules
- Beneficiary nominations
- Investment statements
- Property documents
- Identity documents
- Will or estate instructions
- Provider correspondence

UI requirements:

- Grid and list views
- Search and filters
- File-type icon or thumbnail
- Related asset
- Issue and expiry dates
- Status
- Preview panel or modal
- Simulated upload dropzone
- Simulated processing, success, and failure states
- Replace and delete confirmation interactions

The shell should never imply that a selected local file has actually been securely uploaded.

## 13. Trusted People

Display fictional trusted people and simulated permission controls.

Each person card or row should show:

- Name
- Relationship
- Invitation status
- Identity-verification status
- Access summary
- Last simulated access
- Edit and revoke actions

Permission presets:

- Emergency contact only
- Can see that selected assets exist
- Can view selected asset details
- Can view selected documents
- Full delegated access

Use plain-language permission summaries. Before saving a change, clearly state what the person would gain or lose access to.

Invitations and permission changes remain local simulations.

## 14. AI education feature

The AI feature is a frontend simulation using predefined prompts and canned responses. Do not connect to an AI service.

### Entry points

- Dedicated `Learn with AI` page
- `Ask AI` button on the dashboard
- `Explain this asset` on asset details
- Suggested question cards

### Interface

- Conversation history
- User and assistant message styles
- Suggested prompts
- Typing or loading state
- Source or learning-reference cards
- Related action button
- Helpful or not-helpful feedback controls
- Disclaimer
- Clear conversation button

### Suggested prompts

- `Explain my retirement annuity in simple terms.`
- `What information might my family need for this life policy?`
- `Which parts of my vault are incomplete?`
- `What is the difference between a beneficiary and an executor?`
- `Create a checklist for reviewing my insurance records.`

### Canned response structure

1. Direct explanation
2. Why it matters
3. Suggested next action
4. Educational source label
5. Disclaimer where appropriate

### Required disclaimer

`Next of Kin provides general educational information and does not provide financial, legal, tax, insurance, or estate-planning advice.`

### AI states

- Welcome state
- Suggested-prompt state
- Simulated loading state
- Completed response
- Unable-to-answer state
- Restricted-data state
- Report-response state

## 15. Learning library

Include mock learning modules:

- Understanding life and funeral cover
- Retirement products and beneficiaries
- Creating an asset inventory
- Preparing information for your family
- Wills, executors, and estate basics
- Reviewing beneficiary nominations
- Protecting financial documents
- Digital assets and account access

Each module card should show:

- Title
- Category
- Reading time
- Completion status
- Related vault action

A module detail view may use a drawer, modal, or route. It should include a short lesson, key terms, a knowledge check, and a related action.

## 16. Tasks and reminders

Display system-generated and user-created mock tasks.

Task fields:

- Title
- Related asset
- Due date
- Priority
- Status
- Source

Controls:

- Filter by status and priority
- Mark complete
- Create reminder
- Edit due date
- Open related asset

## 17. Activity

Show a filterable chronological timeline of fictional activity:

- Asset created or updated
- Document added or removed
- Trusted person invited
- Permission changed
- Task completed
- Simulated security event

Filters:

- All
- Assets
- Documents
- Access
- Tasks
- Security

## 18. Settings

Create frontend-only sections for:

- Profile
- Display and default currency
- Notification preferences
- Privacy preferences
- Simulated password and multi-factor authentication
- Simulated sessions and devices
- Data export
- Account deletion

Every control must clearly behave as a prototype. Destructive actions should use confirmation dialogs and update only local state.

## 19. Mock data

Create a coherent fictional household rather than unrelated records.

Suggested owner:

- Name: Naledi Mokoena
- Currency: ZAR
- Location: Johannesburg, South Africa

Suggested assets:

- Emergency savings account
- Retirement annuity
- Employer pension fund
- Life-cover policy
- Funeral-cover policy
- Primary residence
- Unit-trust investment
- Vehicle
- Small business interest
- Digital asset account

Include realistic but entirely fictional values, dates, providers, masked references, beneficiaries, and document names.

Keep mock data in a central module so it can later be replaced by API data.

## 20. Reusable data types

Define frontend TypeScript types for:

- User
- Asset
- Beneficiary
- Document
- TrustedPerson
- Permission
- Task
- ActivityEvent
- LearningModule
- AIMessage

Components should consume typed props rather than embedding data directly.

## 21. Design system

The interface should feel calm, reassuring, and trustworthy without resembling conventional corporate banking software.

Principles:

- Clear hierarchy
- Generous spacing
- Restrained colour
- Broad accessibility across ages and financial-literacy levels
- Plain language
- Minimal visual noise
- Reassuring rather than fear-based messaging

Required reusable components:

- Application shell
- Sidebar and mobile navigation
- Page header
- Summary card
- Asset table and asset card
- Chart and text legend
- Completion indicator
- Status badge
- Alert and attention item
- Multi-step form
- Input, select, date picker, checkbox, and radio group
- Simulated document uploader
- Permission selector
- Avatar and trusted-person card
- Activity timeline
- Task row
- AI conversation panel
- Suggested prompt card
- Learning module card
- Dialog, drawer, tooltip, toast, and dropdown menu
- Skeleton, empty, error, and restricted states

## 22. Accessibility

- Target WCAG 2.2 AA for the shell.
- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Label every form control.
- Provide actionable validation messages.
- Maintain accessible contrast.
- Do not communicate status through colour alone.
- Provide text summaries for charts.
- Respect reduced-motion preferences.
- Support browser zoom and text scaling.
- Use plain language for financial terms.

## 23. Frontend state requirements

Every major section should demonstrate:

- Populated state
- First-use empty state
- Loading skeleton
- Partial-data state
- Validation error
- Recoverable error
- Success confirmation
- Restricted-access state

The dashboard must remain useful when monetary values are hidden or incomplete.

## 24. Recommended stack

- Next.js with TypeScript
- Tailwind CSS
- shadcn/ui or another accessible component foundation
- Client-side state through React state or a lightweight store
- Local storage for optional prototype persistence
- Static mock-data modules
- Accessible chart library with text summaries
- Lucide or an equivalent consistent icon set

No backend service, authentication provider, database, storage provider, analytics service, or AI SDK is required.

## 25. Frontend acceptance criteria

The shell is complete when:

- All required routes are implemented.
- Navigation works across desktop, tablet, and mobile.
- Dashboard cards and charts use coherent fictional data.
- Users can search and filter assets.
- Users can open an asset detail view.
- Users can complete the add-asset flow and see local state update.
- Users can interact with simulated document-management states.
- Users can edit simulated trusted-person permissions.
- Users can ask predefined AI questions and receive canned educational responses.
- Tasks and reminders can be updated locally.
- Empty, loading, error, success, and restricted states exist.
- Monetary values can be hidden.
- Core flows are keyboard accessible.
- The mobile reference screens are reflected once supplied.
- No interface claims that data has been securely stored, verified, submitted, or shared externally.

## 26. Build sequence

### Phase 1: Foundations

- Set up design tokens, typography, spacing, icons, and reusable primitives.
- Build the responsive application shell and navigation.
- Add typed mock data and local state.

### Phase 2: Dashboard and assets

- Build the overview dashboard.
- Build asset table, mobile cards, filters, and details.
- Build the add-asset journey.

### Phase 3: Documents and trusted people

- Build the document library and simulated upload states.
- Build trusted-person cards, invitations, and permission controls.

### Phase 4: AI education and learning

- Build the AI conversation interface with canned responses.
- Build learning cards and module views.
- Connect contextual prompts from dashboard and asset details.

### Phase 5: Tasks, activity, settings, and quality

- Build remaining routes.
- Add all required states.
- Test responsive layouts and accessibility.
- Incorporate the supplied mobile references.

## 27. Instructions for the AI builder

- Build only the frontend shell.
- Use fictional data only.
- Do not connect external services.
- Do not implement real authentication, uploads, invitations, analytics, AI, or financial integrations.
- Keep mock data separate from components.
- Build reusable components before assembling pages.
- Make all prototype actions reversible or resettable.
- Clearly label simulations where a user might otherwise assume an external action occurred.
- Use the supplied mobile screens as the visual source of truth when they become available.
- Do not invent financial, tax, legal, insurance, or estate rules.
- Preserve accessibility and responsive behaviour throughout the build.
