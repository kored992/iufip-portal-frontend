# Phase 1 execution plan

Source: IUFIP User Journeys and Delivery Plan v1.0, pp. 22–25, 27. Revised dates: M1 ends Dec 3 instead of Dec 4; M2 starts Dec 4 instead of Dec 5. Dates are 2026.

## M1 — 2026-11-27 to 2026-12-03

- [ ] **M1-FE-01** Design tokens from IUFIP's brand: colours, typography, spacing
- [ ] **M1-FE-02** Shared components: buttons, fields, selects, file upload, filterable tables, status badges, dialogs, toasts, empty, loading and error states
- [ ] **M1-FE-03** App shell: role-based sidebar, top bar, breadcrumbs, mobile navigation
- [ ] **M1-FE-04** Page patterns: list, detail with tabs and history, multi-step form, approval panel, dashboard tiles
- [ ] **M1-FE-05** English/French language framework and switch
- [ ] **M1-FE-06** Sign in, forgot password, reset password and account activation screens
- [ ] **M1-BE-01** API project structure, configuration, validation and error format
- [ ] **M1-BE-02** Database schema v1: identity, roles, academic structure, applications, students; migrations
- [ ] **M1-BE-03** Authentication: sign-in, password hashing, reset, invitations, rate limiting
- [ ] **M1-BE-04** Permission guard enforced on every endpoint
- [ ] **M1-BE-05** Audit log service
- [ ] **M1-BE-06** File service: Cloudinary signed upload and authenticated download
- [ ] **M1-BE-07** Email sending service with English and French templates
- [ ] **M1-SH-01** Repositories, branching and code review rules
- [ ] **M1-SH-02** Automatic deployment to a staging environment
- [ ] **M1-SH-03** API contract (OpenAPI) and mock data so frontend work is never blocked
- [ ] **M1-SH-04** Seed data: IUFIP's four programs, levels and sample users

## M2 — 2026-12-04 to 2026-12-11

- [ ] **M2-FE-01** User management: list, invite, edit roles, deactivate and reactivate
- [ ] **M2-FE-02** Audit log viewer
- [ ] **M2-FE-03** Academic years and semesters
- [ ] **M2-FE-04** Cycles, programs, levels, cohorts, groups and training modes
- [ ] **M2-FE-05** Curriculum builder: UEs, subjects, coefficients and credits per program, level and semester
- [ ] **M2-FE-06** Teachers: list, profile and invitation
- [ ] **M2-FE-07** Teaching assignments
- [ ] **M2-FE-08** Application requirements by program, level and training mode
- [ ] **M2-BE-01** Users and invitations API
- [ ] **M2-BE-02** Academic structure API with per-year versions
- [ ] **M2-BE-03** Curriculum API and checks (each subject in one UE per semester, coefficients above zero)
- [ ] **M2-BE-04** Teachers and assignments API
- [ ] **M2-BE-05** Application requirements API
- [ ] **M2-BE-06** Audit log search API

## M3 — 2026-12-12 to 2026-12-18

- [ ] **M3-FE-01** Public Apply page; applicant sign-up with email confirmation
- [ ] **M3-FE-02** Multi-step application form with draft saving
- [ ] **M3-FE-03** Document upload driven by the program's requirements
- [ ] **M3-FE-04** Applicant dashboard: status timeline, messages, interview details
- [ ] **M3-FE-05** Admissions queue with filters
- [ ] **M3-FE-06** Application review: document preview and verification, information request, interview invitation, decision
- [ ] **M3-FE-07** Admission letter download
- [ ] **M3-BE-01** Applicant accounts and email confirmation codes
- [ ] **M3-BE-02** Applications API and status rules with full history
- [ ] **M3-BE-03** Document verification and information requests
- [ ] **M3-BE-04** Interview and test scheduling and outcomes
- [ ] **M3-BE-05** Decisions and their notifications
- [ ] **M3-BE-06** Admission letter PDF from IUFIP's template
- [ ] **M3-BE-07** Duplicate application detection

## M4 — 2026-12-19 to 2026-12-24

- [ ] **M4-FE-01** Complete registration flow for admitted applicants
- [ ] **M4-FE-02** Registration validation queue
- [ ] **M4-FE-03** Students list and student file: profile, enrolment, documents, history
- [ ] **M4-FE-04** Bulk import of current students: template, upload, row errors
- [ ] **M4-FE-05** Student workspace: dashboard, profile, program and courses, documents
- [ ] **M4-FE-06** Teacher workspace: dashboard, my subjects, class lists
- [ ] **M4-FE-07** Re-registration: window setup, student request, review queue
- [ ] **M4-FE-08** Transfer and change of program: request and review
- [ ] **M4-FE-09** Announcement composer and notification centre
- [ ] **M4-FE-10** Admissions and enrolment overview
- [ ] **M4-BE-01** Application-to-student conversion and student ID generator
- [ ] **M4-BE-02** Enrolments API
- [ ] **M4-BE-03** Excel import service with row-by-row checks
- [ ] **M4-BE-04** Re-registration API
- [ ] **M4-BE-05** Transfer requests API
- [ ] **M4-BE-06** Announcements and audience targeting
- [ ] **M4-BE-07** Notification events for every Phase 1 journey
- [ ] **M4-BE-08** Overview figures and Excel export

## M5 — 2026-12-26 to 2026-12-28

- [ ] **M5-QA-01** End-to-end test of every Phase 1 journey on computer and phone
- [ ] **M5-QA-02** Permission tests for every role
- [ ] **M5-QA-03** Slow-connection check of the main screens
- [ ] **M5-QA-04** French translation review
- [ ] **M5-QA-05** Fix of all critical defects
- [ ] **M5-SH-01** Phase 1 demo to IUFIP and acceptance on staging
- [ ] **M5-SH-02** Short user guides for Admissions, Academic Affairs, teachers and students

## Acceptance on staging
- [ ] Mobile application, missing document correction, admission, registration and ID.
- [ ] Correct teacher class lists and student program/courses.
- [ ] Excel import without duplicate IDs; existing students sign in.
- [ ] Academic Affairs configures full curriculum without developer help.
- [ ] Re-registration and transfer end-to-end with history.
- [ ] Role and record-level access enforced by server.
- [ ] Decisions and validations audited with actor and time.
- [ ] Invitation, confirmation, decision and reset emails in EN/FR.
- [ ] Phone and slow-network usability.
- [ ] Announcements reach exactly selected audience.
