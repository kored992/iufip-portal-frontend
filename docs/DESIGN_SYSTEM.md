# IUFIP Design System v1.0

Status: visual direction approved; implementation and accessibility verification pending. The approved HTML prototype is the visual reference. Preserve its appearance; add persistent sidebar logout.

## Identity
Academic Authority, light mode only, balanced density, Inter, official Hugeicons stroke-rounded. No decorative borders, gradients, heavy shadows or gratuitous animation. Flat white cards on neutral background; whitespace and contrast separate content. Essential focus and control boundaries are exceptions.

| Token | Value |
|---|---|
| Navy | #102A56 |
| Workflow | #2459A6 |
| Creation | #111111 |
| Brand red | #C62828 |
| Background | #F1F4F8 |
| Surface | #FFFFFF |
| Secondary surface | #F7F8FA |
| Input | #E9EDF3 |
| Selected | #E4EDFA |
| Text | #172033 |
| Secondary text | #475569 |
| Muted | #64748B |
| Sidebar text | #D4E1F5 |
| Sidebar muted | #9DB3D4 |
| Success solid / background / text | #15803D / #DCFCE7 / #166534 |
| Warning solid / background / text | #B45309 / #FEF3C7 / #92400E |
| Error solid / background / text | #B91C1C / #FEE2E2 / #991B1B |
| Info solid / background / text | #1D4ED8 / #DBEAFE / #1E40AF |

Approximate desktop composition: white 43%, neutral 25%, navy 18%, blue 5%, black 3%, text 4%, accents 2%; not pixel quotas. Use semantic tokens, not literal colours in screens.

## Typography
Inter size/weight/line-height in px: display 36/700/44; page 28/600/36; section 22/600/30; card 18/600/26; subheading 16/600/24; large body 16/400/24; body 14/400/22; button and label 14/500/20; table 14/400/20; caption 12/400/18. Sentence case, tabular numerals, flexible French labels.

## Spacing and layout
4px scale: 4,8,12,16,20,24,32,40,48,64,80,96. Sidebar 256px expanded/72px collapsed; sticky topbar 64px; desktop/tablet/mobile padding 32/24/16; card padding 24; grid gap 24; section gap 32. Adaptive full width, standard forms max 720px, auth max 440px. Radii 4/8/12/16; pills 9999px.

## Components
Buttons pill-shaped: black create/add/invite; blue continue/save/submit/sign in; soft blue secondary; neutral cancel/back/export; green explicit approval; red destructive/reject. One dominant action per group. Heights 32/40/48/56; accessible hover, focus, disabled and loading. Ordinary inputs filled grey, 44px high, radius 8; search pill-shaped, clear control and optional 300ms debounce. Labels persistent; errors inline; mobile input text 16px. Cards flat, radius 8, no shadow. Tables grey header, alternating white and #F7F8FA, hover #E4EDFA, rows 52px (compact 44), no decorative dividers; default page 25, options 10/25/50/100. Status badges use semantic tint plus text, never colour alone. Tabs filled selected, no underline. Dialog widths 400/480/640/800 as appropriate; radius 16, focus trap and restoration. Use subtle elevation only for floating surfaces. Include empty, loading, error, forbidden and success states. Hugeicons only; accessible names for icon-only controls.

## Shell and navigation
Grouped collapsible submenus, navy sidebar, lighter blue selected item, sticky white topbar with breadcrumbs, language, notifications and profile only in topbar. Sidebar navigation scrolls independently; footer stays anchored at bottom. Logout is mandatory across all workspaces, icon-only with tooltip when collapsed, available in mobile drawer; confirmation with cancel and red pill logout. Production logout invalidates session and clears sensitive caches. Persist collapse preference. No decorative separators. Mobile/tablet full-height navy drawer with keyboard dismissal and focus restoration. Split-screen desktop authentication, single column mobile.

## Responsive and motion
320–479 small mobile, 480–767 mobile, 768–1023 tablet, 1024–1279 collapsed desktop default, 1280+ expanded default. Test 320/375/768/1024/1280/1440/1920. Stack forms and charts, use priority table columns or contained scrolling, filter drawer on mobile. Motion hover 120ms, press 100ms, dropdown/tab 150ms, sidebar/dialog/toast 200ms, drawer 250ms; respect reduced motion.

## Templates
Dashboard, list, detail with history, standard form, multi-step form, approval/review, authentication. Role-specific dashboards prioritize next actions over decoration. Charts require labels, meaningful scales and accessible alternatives. No fake functionality or future modules in live navigation.

## Workspaces
Eight confirmed in accepted delivery plan as previously reviewed: Applicant, Student, Teacher, Admissions and Registration Office, Academic Affairs, Accounting, Management, Technical Administrator. Accounting is a future-phase preview, not December operational scope. Directorate of Studies approval authority needs role mapping confirmation. Do not assume permissions or multi-role switching. Original functional specification and PRD cross-check remains outstanding.
