// DEMO DATA ONLY — static sample content for the UI prototype. Not persisted, not secured.
export type ProjectStatus = "Planning" | "In progress" | "Sign-off" | "Closed";
export type ExecStatus = "Passed" | "Failed" | "Blocked" | "Not run";
export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface Counts { passed: number; failed: number; blocked: number; notRun: number }

export interface Suite { name: string; counts: Counts }
export interface TesterLoad { name: string; role: string; assigned: number; done: number; lastActive: string }
export interface Defect { id: string; title: string; severity: Severity; status: "Open" | "In progress" | "Ready to retest" | "Resolved"; owner: string; testCase: string }

export interface Project {
  id: string;
  name: string;
  client: string;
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
      { name: "Omar Farouk", role: "AP Supervisor", assigned: 32, done: 30, lastActive: "12 min ago" },
      { name: "Lena Müller", role: "Credit Controller", assigned: 28, done: 21, lastActive: "1 h ago" },
      { name: "Priya Nair", role: "Financial Analyst", assigned: 26, done: 14, lastActive: "Yesterday" },
      { name: "James O'Connor", role: "Asset Accountant", assigned: 22, done: 6, lastActive: "3 days ago" },
    ],
    defects: [
      { id: "DEF-214", title: "Three-way match ignores tolerance on partial deliveries", severity: "Critical", status: "In progress", owner: "Dev · K. Tanaka", testCase: "P2P-031" },
      { id: "DEF-209", title: "Customer credit block not released after payment", severity: "High", status: "Open", owner: "Unassigned", testCase: "O2C-018" },
      { id: "DEF-203", title: "Depreciation run posts to wrong cost centre", severity: "High", status: "Ready to retest", owner: "Dev · A. Silva", testCase: "FA-007" },
      { id: "DEF-198", title: "Invoice PDF shows old company address", severity: "Low", status: "Open", owner: "Dev · K. Tanaka", testCase: "O2C-042" },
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
    owner: "Daniel Reyes",
    status: "Sign-off",
    startDate: "2026-10-20",
    endDate: "2026-12-01",
    testers: 7,
    openDefects: 1,
    counts: { passed: 96, failed: 2, blocked: 0, notRun: 4 },
    suites: [], testerLoad: [], defects: [], signOff: [],
  },
  {
    id: "hr-portal-meridian",
    name: "Employee Self-Service Portal",
    client: "Meridian Health",
    owner: "Sara Haddad",
    status: "In progress",
    startDate: "2026-11-16",
    endDate: "2026-12-18",
    testers: 18,
    openDefects: 14,
    counts: { passed: 74, failed: 21, blocked: 12, notRun: 103 },
    suites: [], testerLoad: [], defects: [], signOff: [],
  },
  {
    id: "wms-northstar",
    name: "Warehouse Management Go-Live",
    client: "Northstar Retail",
    owner: "Aisha Bello",
    status: "Planning",
    startDate: "2026-12-07",
    endDate: "2027-01-22",
    testers: 9,
    openDefects: 0,
    counts: { passed: 0, failed: 0, blocked: 0, notRun: 136 },
    suites: [], testerLoad: [], defects: [], signOff: [],
  },
  {
    id: "dynamics-crm-orion",
    name: "Dynamics 365 CRM Migration",
    client: "Orion Energy",
    owner: "Daniel Reyes",
    status: "Closed",
    startDate: "2026-08-03",
    endDate: "2026-09-25",
    testers: 11,
    openDefects: 0,
    counts: { passed: 188, failed: 0, blocked: 0, notRun: 0 },
    suites: [], testerLoad: [], defects: [], signOff: [],
  },
];

export const recentActivity = [
  { who: "Omar Farouk", what: "failed P2P-031 · Partial delivery invoice match", when: "12 min ago", kind: "Failed" as ExecStatus },
  { who: "Lena Müller", what: "passed O2C-022 · Apply incoming payment", when: "48 min ago", kind: "Passed" as ExecStatus },
  { who: "Priya Nair", what: "marked R2R-014 as blocked · Missing GL account", when: "2 h ago", kind: "Blocked" as ExecStatus },
  { who: "K. Tanaka", what: "moved DEF-203 to Ready to retest", when: "3 h ago", kind: "Passed" as ExecStatus },
  { who: "Ahmed Saleh", what: "passed ESS-008 · Submit leave request", when: "5 h ago", kind: "Passed" as ExecStatus },
];

export const total = (c: Counts) => c.passed + c.failed + c.blocked + c.notRun;
export const executed = (c: Counts) => c.passed + c.failed + c.blocked;
export const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));
export const getProject = (id: string) => projects.find((p) => p.id === id);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
