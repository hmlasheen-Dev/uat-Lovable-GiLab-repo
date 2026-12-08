// DEMO DATA ONLY — static sample content for the UI prototype. Not persisted, not secured.
export type ProjectStatus = "Planning" | "In progress" | "Sign-off" | "Closed";
export type ExecStatus = "Passed" | "Failed" | "Blocked" | "Not run";
export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface Counts {
  passed: number;
  failed: number;
  blocked: number;
  notRun: number;
}

export interface Suite {
  name: string;
  counts: Counts;
}
export interface TesterLoad {
  name: string;
  role: string;
  assigned: number;
  done: number;
  lastActive: string;
}
export interface Defect {
  id: string;
  title: string;
  severity: Severity;
  status: "Open" | "In progress" | "Ready to retest" | "Resolved";
  owner: string;
  testCase: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  clientId?: string;
  owner: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  testers: number;
  openDefects: number;
  counts: Counts;
  suites: Suite[];
  testerLoad: TesterLoad[];
  defects: Defect[];
  signOff: { label: string; done: boolean }[];
}

export const organization = { name: "Northwind Consulting", plan: "Demo workspace" };
export const currentUser = { name: "Sara Haddad", role: "Project Manager", initials: "SH" };

export const projects: Project[] = [
  {
    id: "sap-finance-acme",
    name: "SAP S/4HANA Finance Rollout",
    client: "Acme Logistics",
    clientId: "acme",
    owner: "Sara Haddad",
    status: "In progress",
    startDate: "2026-11-09",
    endDate: "2026-12-11",
    testers: 12,
    openDefects: 9,
    counts: { passed: 142, failed: 18, blocked: 7, notRun: 61 },
    suites: [
      { name: "Procure to Pay", counts: { passed: 48, failed: 6, blocked: 2, notRun: 8 } },
      { name: "Order to Cash", counts: { passed: 39, failed: 5, blocked: 1, notRun: 15 } },
      { name: "Record to Report", counts: { passed: 31, failed: 4, blocked: 3, notRun: 22 } },
      { name: "Fixed Assets", counts: { passed: 24, failed: 3, blocked: 1, notRun: 16 } },
    ],
    testerLoad: [
      {
        name: "Omar Farouk",
        role: "AP Supervisor",
        assigned: 32,
        done: 30,
        lastActive: "12 min ago",
      },
      {
        name: "Lena Müller",
        role: "Credit Controller",
        assigned: 28,
        done: 21,
        lastActive: "1 h ago",
      },
      {
        name: "Priya Nair",
        role: "Financial Analyst",
        assigned: 26,
        done: 14,
        lastActive: "Yesterday",
      },
      {
        name: "James O'Connor",
        role: "Asset Accountant",
        assigned: 22,
        done: 6,
        lastActive: "3 days ago",
      },
    ],
    defects: [
      {
        id: "DEF-214",
        title: "Three-way match ignores tolerance on partial deliveries",
        severity: "Critical",
        status: "In progress",
        owner: "Dev · K. Tanaka",
        testCase: "P2P-031",
      },
      {
        id: "DEF-209",
        title: "Customer credit block not released after payment",
        severity: "High",
        status: "Open",
        owner: "Unassigned",
        testCase: "O2C-018",
      },
      {
        id: "DEF-203",
        title: "Depreciation run posts to wrong cost centre",
        severity: "High",
        status: "Ready to retest",
        owner: "Dev · A. Silva",
        testCase: "FA-007",
      },
      {
        id: "DEF-198",
        title: "Invoice PDF shows old company address",
        severity: "Low",
        status: "Open",
        owner: "Dev · K. Tanaka",
        testCase: "O2C-042",
      },
    ],
    signOff: [
      { label: "All critical test cases executed", done: false },
      { label: "No open critical defects", done: false },
      { label: "Business process owners reviewed results", done: false },
      { label: "Test scope agreed with client", done: true },
      { label: "Testers onboarded and invited", done: true },
    ],
  },
  {
    id: "salesforce-cpq-brightway",
    name: "Salesforce CPQ Upgrade",
    client: "Brightway Insurance",
    clientId: "brightway",
    owner: "Daniel Reyes",
    status: "Sign-off",
    startDate: "2026-10-20",
    endDate: "2026-12-01",
    testers: 7,
    openDefects: 1,
    counts: { passed: 96, failed: 2, blocked: 0, notRun: 4 },
    suites: [],
    testerLoad: [],
    defects: [],
    signOff: [],
  },
  {
    id: "hr-portal-meridian",
    name: "Employee Self-Service Portal",
    client: "Meridian Health",
    clientId: "meridian",
    owner: "Sara Haddad",
    status: "In progress",
    startDate: "2026-11-16",
    endDate: "2026-12-18",
    testers: 18,
    openDefects: 14,
    counts: { passed: 74, failed: 21, blocked: 12, notRun: 103 },
    suites: [],
    testerLoad: [],
    defects: [],
    signOff: [],
  },
  {
    id: "wms-northstar",
    name: "Warehouse Management Go-Live",
    client: "Northstar Retail",
    clientId: "northstar",
    owner: "Aisha Bello",
    status: "Planning",
    startDate: "2026-12-07",
    endDate: "2027-01-22",
    testers: 9,
    openDefects: 0,
    counts: { passed: 0, failed: 0, blocked: 0, notRun: 136 },
    suites: [],
    testerLoad: [],
    defects: [],
    signOff: [],
  },
  {
    id: "dynamics-crm-orion",
    name: "Dynamics 365 CRM Migration",
    client: "Orion Energy",
    clientId: "orion",
    owner: "Daniel Reyes",
    status: "Closed",
    startDate: "2026-08-03",
    endDate: "2026-09-25",
    testers: 11,
    openDefects: 0,
    counts: { passed: 188, failed: 0, blocked: 0, notRun: 0 },
    suites: [],
    testerLoad: [],
    defects: [],
    signOff: [],
  },
];

export const recentActivity = [
  {
    who: "Omar Farouk",
    what: "failed P2P-031 · Partial delivery invoice match",
    when: "12 min ago",
    kind: "Failed" as ExecStatus,
  },
  {
    who: "Lena Müller",
    what: "passed O2C-022 · Apply incoming payment",
    when: "48 min ago",
    kind: "Passed" as ExecStatus,
  },
  {
    who: "Priya Nair",
    what: "marked R2R-014 as blocked · Missing GL account",
    when: "2 h ago",
    kind: "Blocked" as ExecStatus,
  },
  {
    who: "K. Tanaka",
    what: "moved DEF-203 to Ready to retest",
    when: "3 h ago",
    kind: "Passed" as ExecStatus,
  },
  {
    who: "Ahmed Saleh",
    what: "passed ESS-008 · Submit leave request",
    when: "5 h ago",
    kind: "Passed" as ExecStatus,
  },
];

export const total = (c: Counts) => c.passed + c.failed + c.blocked + c.notRun;
export const executed = (c: Counts) => c.passed + c.failed + c.blocked;
export const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));
export const getProject = (id: string) => projects.find((p) => p.id === id);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// ---- Branding (demo) ----
export interface Branding {
  name: string;
  logoUrl?: string;
  initials: string;
  primary: string;
  secondary: string;
}
export interface Client {
  id: string;
  name: string;
  initials: string;
  logoUrl?: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  brandingEnabled: boolean;
  primary: string;
  secondary: string;
}
export type BrandingSource = "client" | "organization" | "default";

export const defaultBranding: Branding = {
  name: "UAT Portal",
  initials: "UP",
  primary: "#3b3fb4",
  secondary: "#eef0fb",
};

export const organizationBranding: Branding & { configured: boolean } = {
  name: "Northwind Consulting",
  initials: "NC",
  primary: "#1f5f8b",
  secondary: "#e8f1f7",
  configured: true,
};

export const clients: Client[] = [
  {
    id: "acme",
    name: "Acme Logistics",
    initials: "AL",
    industry: "Logistics",
    contactName: "Hannah Weber",
    contactEmail: "h.weber@acme-logistics.example",
    contactPhone: "+49 30 5550 1820",
    brandingEnabled: true,
    primary: "#c2410c",
    secondary: "#fff1e8",
  },
  {
    id: "brightway",
    name: "Brightway Insurance",
    initials: "BI",
    industry: "Insurance",
    contactName: "Marcus Lee",
    contactEmail: "marcus.lee@brightway.example",
    contactPhone: "+1 312 555 0147",
    brandingEnabled: true,
    primary: "#0f766e",
    secondary: "#e6f5f3",
  },
  {
    id: "meridian",
    name: "Meridian Health",
    initials: "MH",
    industry: "Healthcare",
    contactName: "Dr. Fatima Khan",
    contactEmail: "f.khan@meridianhealth.example",
    contactPhone: "+44 20 7946 0321",
    brandingEnabled: false,
    primary: "#7c3aed",
    secondary: "#f3edff",
  },
  {
    id: "northstar",
    name: "Northstar Retail",
    initials: "NR",
    industry: "Retail",
    contactName: "Tom Andersson",
    contactEmail: "tom.andersson@northstar.example",
    contactPhone: "+46 8 555 019 22",
    brandingEnabled: false,
    primary: "#1d4ed8",
    secondary: "#e8efff",
  },
  {
    id: "orion",
    name: "Orion Energy",
    initials: "OE",
    industry: "Energy",
    contactName: "Layla Mansour",
    contactEmail: "l.mansour@orion-energy.example",
    contactPhone: "+971 4 555 0198",
    brandingEnabled: true,
    primary: "#b45309",
    secondary: "#fdf3e3",
  },
];

/** Client branding when enabled, else organization branding when configured, else UAT Portal default. */
export function resolveBranding(
  client: Client | undefined,
  org: Branding & { configured: boolean },
): Branding & { source: BrandingSource } {
  if (client?.brandingEnabled) {
    const { name, initials, primary, secondary } = client;
    return {
      name,
      initials,
      primary,
      secondary,
      ...(client.logoUrl ? { logoUrl: client.logoUrl } : {}),
      source: "client",
    };
  }
  if (org.configured) {
    const { configured: _c, ...rest } = org;
    return { ...rest, source: "organization" };
  }
  return { ...defaultBranding, source: "default" };
}

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("") || "?";

// ---- Test cases (demo) ----
// Each case carries an explicit projectId (maps to test_cases.project_id later). Never fall back to another project's cases.
export interface TestCase {
  id: string;
  projectId: string;
  code: string;
  title: string;
  suite: string;
  steps: string[];
  expectedResult: string;
}

export const testCases: TestCase[] = [
  {
    id: "tc-sap-p2p-012",
    projectId: "sap-finance-acme",
    code: "P2P-012",
    suite: "Procure to Pay",
    title: "Post a vendor invoice",
    steps: [
      "Open the supplier invoice inbox and select invoice INV-88231.",
      "Check that the purchase order and goods receipt are linked.",
      "Click Post and note the document number shown.",
    ],
    expectedResult:
      "The invoice posts without errors and a document number starting with 51 appears.",
  },
  {
    id: "tc-sap-o2c-022",
    projectId: "sap-finance-acme",
    code: "O2C-022",
    suite: "Order to Cash",
    title: "Apply an incoming customer payment",
    steps: [
      "Open Incoming Payments and search for customer C-10442.",
      "Select the open invoice for 12,400.00 EUR.",
      "Apply the bank receipt and save.",
    ],
    expectedResult: "The invoice shows as cleared and the customer balance drops to zero.",
  },
  {
    id: "tc-cpq-q-004",
    projectId: "salesforce-cpq-brightway",
    code: "CPQ-004",
    suite: "Quoting",
    title: "Create a renewal quote with a discount",
    steps: [
      "Open the opportunity “Harbor Freight – Fleet Renewal”.",
      "Click New Quote and add the Commercial Auto product.",
      "Apply a 10% discount and click Calculate.",
    ],
    expectedResult:
      "The quote total updates and the discount needs no extra approval because it is under 15%.",
  },
  {
    id: "tc-ess-008",
    projectId: "hr-portal-meridian",
    code: "ESS-008",
    suite: "Leave",
    title: "Submit a leave request",
    steps: [
      "Sign in to the employee portal and open Time Off.",
      "Choose Annual Leave for 15–17 December.",
      "Add a short note and click Submit.",
    ],
    expectedResult: "The request appears as Pending and your remaining balance shows 3 days less.",
  },
  {
    id: "tc-ess-011",
    projectId: "hr-portal-meridian",
    code: "ESS-011",
    suite: "Profile",
    title: "Update your home address",
    steps: [
      "Open My Profile and click Edit next to Address.",
      "Enter a new address and click Save.",
    ],
    expectedResult: "The new address is shown and a confirmation message appears.",
  },
];

export const getProjectTestCases = (projectId: string) =>
  testCases.filter((t) => t.projectId === projectId);
