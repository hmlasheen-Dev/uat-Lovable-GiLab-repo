# UAT Portal

Act as a senior SaaS product designer, UX architect, and full-stack application developer.

I am building a global B2B SaaS product called UAT Portal.

PRODUCT OBJECTIVE:
Replace Excel-based User Acceptance Testing trackers with a simple, professional, link-based UAT management platform.

TARGET CUSTOMERS:
1. Businesses conducting internal UAT.
2. IT consultants managing client UAT.
3. Software vendors and implementation partners.

USER ROLES:
- Organization Admin
- Project Manager
- Business Tester
- Technical Team Member

CORE PRODUCT WORKFLOWS:

A. PROJECT MANAGER
- Create and manage organizations and UAT projects.
- Create test suites and test cases.
- Import business cases using Excel templates.
- Assign test cases to testers.
- Generate secure tester invitation links.
- Monitor execution progress.
- Review failures and evidence.
- Export UAT reports.

B. BUSINESS TESTER
- Access tests using a secure invitation link or account.
- See assigned test cases.
- Read clear business instructions.
- View expected results.
- Mark a test as Pass, Fail, or Blocked.
- Upload screenshots.
- Add comments.
- Move to the next assigned test.

C. TECHNICAL TEAM
- Review failed executions.
- Review screenshot evidence.
- Update defect status.
- Add resolution comments.

D. ORGANIZATION ADMIN
- Manage organization details.
- Manage team members and permissions.
- Configure organization logo and brand colors.
- Manage projects.

DESIGN DIRECTION:
Build a premium, modern B2B SaaS product. Use a clean, minimal interface, professional light theme, responsive desktop/tablet/mobile layout, intuitive navigation, clear typography and accessible contrast. Avoid unnecessary complexity.

PRIMARY NAVIGATION:
Dashboard, Projects, Test Cases, Testers, Defects, Reports, Organization Settings.

IMPORTANT DESIGN PRINCIPLES:
Business testers should not require software testing experience. The tester interface must be extremely simple. Project managers should understand project status immediately. The application should feel like a commercial SaaS product, not an admin template.

DEVELOPMENT RULES:
1. Start with the product structure and visual interface.
2. Do not build all features at once.
3. Do not connect a production database yet.
4. Do not implement payment processing yet.
5. Use realistic demonstration data.
6. Keep components reusable.
7. Make the project responsive.
8. Do not create fake security mechanisms or pretend demo data is production functionality.
9. Explain architectural decisions before making major changes.

FIRST TASK:
Prepare the application shell, navigation, dashboard, project listing, and sample project overview. Before implementing, show me the proposed page structure and visual direction for approval.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8ddcb274-034b-4e27-99d8-d6ff73234633).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
