window.GAPS = [
 {
  "api": "GET /v1/admin/dashboard (members.activeToday, activeLast7Days, basicCompletePercent, detailsCompletePercent)",
  "area": "Dashboard",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Admin/Actions/GetDashboardData.php:48-56",
   "admin/features/dashboard/components/overview-metrics.tsx:40-45"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Regenerate contracts and show daily/weekly active mothers and profile completion on the dashboard.",
  "note": "Done: Admin mintboxstudio/MomIQ-Admin#36 (merged 2026-12-03).",
  "now": "The API returns activeToday, activeLast7Days, basicCompletePercent and detailsCompletePercent, but the portal's contracts lack them; the active-mothers card says 'Data not available' and profile completion is not shown.",
  "order": 1,
  "owner": "",
  "page": "Dashboard",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-08"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "done",
  "title": "Dashboard: show active users and profile completion",
  "updatedAt": "2026-12-03T17:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "dashboard-active-users-completion"
 },
 {
  "api": "GET /v1/admin/dashboard (new members.growthPercent30d)",
  "area": "Dashboard",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Admin/Actions/GetDashboardData.php:42-47",
   "admin/features/dashboard/components/overview-metrics.tsx:12-20"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "API: growth % of registrations in the last 30 days vs the 30 days before. Portal: show it as the registered card's badge.",
  "note": "Done: API #72 + Admin #36 (both merged 2026-12-03).",
  "now": "Registered mothers shows the all-time total with no badge; the API has no growth figure.",
  "order": 2,
  "owner": "",
  "page": "Dashboard",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-08"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "done",
  "title": "Dashboard: 30-day growth badge on registered mothers",
  "updatedAt": "2026-12-03T17:00:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "dashboard-registered-growth"
 },
 {
  "api": "None",
  "area": "Portal UI",
  "effort": "S",
  "evidence": [
   "admin/features/admin-api/components/articles-view.tsx:41",
   "admin/features/inquiries/components/inquiries-view.tsx:53",
   "admin/features/dashboard/model.ts:47",
   "admin/components/molecules/date-time-picker.tsx:17"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Confirm whether UI-04 DD/MM/YYYY applies to the portal (or the Figma format), then use one shared date formatter on every page.",
  "note": "Decided 2026-12-03: DD/MM/YYYY and 24-hour HH:mm, Sri Lanka time. Done: Admin #36 (merged 2026-12-03), shared lib/format-date.ts.",
  "now": "Some screens show 'Dec 2, 2026' (Intl 'en'), others '2 Dec 2026' (en-GB), the date picker uses en-US; none use DD/MM/YYYY.",
  "order": 3,
  "owner": "",
  "page": "Dashboard",
  "phase": "P1",
  "req_ids": [
   "UI-04"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "done",
  "title": "Show dates the same way across the admin portal",
  "updatedAt": "2026-12-03T17:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "admin-date-format"
 },
 {
  "api": "GET /v1/admin/dashboard",
  "area": "Dashboard",
  "effort": "S",
  "evidence": [
   "admin/features/dashboard/components/verification-funnel.tsx:5",
   "api/app/Modules/Admin/Actions/GetDashboardData.php:40"
  ],
  "figma": [
   {
    "label": "Admin / 01 Dashboard",
    "node": "4132:25069"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Show registered versus verified counts and profile completion for the selected range (FR-ADM-08).",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Done: API #72 + Admin #36 (both merged 2026-12-03). Not in the SRS (not planned): the 5-step funnel (OTP confirmed, consent accepted, documents submitted) with bars; it was built anyway in the same PRs.",
  "now": "The Verification funnel card shows only 'Verified (badge issued)'. 'Registered (OTP confirmed)', 'Consent accepted', 'Profile details completed' and 'Documents submitted' are hard-coded empty ('—' with a grey bar) because the dashboard API returns no such counts.",
  "order": 3.1,
  "owner": "",
  "page": "Dashboard",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-08"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "done",
  "title": "Dashboard: registered vs verified and profile completion",
  "updatedAt": "2026-12-03T17:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "dashboard-funnel-step-counts"
 },
 {
  "api": "GET /v1/admin/dashboard",
  "area": "Dashboard",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Admin/Actions/GetDashboardSections.php:70",
   "admin/features/dashboard/components/engagement-summary.tsx:20",
   "admin/features/dashboard/components/overview-metrics.tsx:31"
  ],
  "extra_reason": "FR-ADM-08 lists no content views, email open rate or week-on-week badges. Mostly built already in API #72 / Admin #36 by decision on 03/12/2026.",
  "figma": [
   {
    "label": "Admin / 01 Dashboard",
    "node": "4132:25069"
   },
   {
    "label": "Quiz completions",
    "node": "4132:25193"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "Counting specialist content views may need the app's content-detail endpoint to record a view.",
  "needed": "The design shows all four engagement figures with a change vs the prior week (+14%, +3 pts), and 'Average review time' under Pending verifications. SRS FR-ADM-08 asks only for forum activity and the verification backlog, so ask the client whether content views, email open tracking and trend badges are wanted in Phase 1.",
  "note": "Decided 2026-12-03: option A, all but email opens (content views recorded on the server, week-on-week badges, avg review time; open-rate card removed). Done: API #72 + Admin #36 (both merged 2026-12-03).",
  "now": "Weekly engagement shows quiz completions and forum posts and comments. 'Specialist content views' and 'Pregnancy email open rate' always show '—' because the API returns null (views and opens aren't recorded). No card shows the change against the previous week, and the Pending verifications card has no average review time.",
  "order": 3.2,
  "owner": "",
  "page": "Dashboard",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-08"
  ],
  "srs": "",
  "srs_priority": "",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Dashboard: content views, email open rate and week-on-week change",
  "updatedAt": "2026-12-03T17:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "dashboard-engagement-trends"
 },
 {
  "api": "POST /admin/verifications/assign",
  "area": "Verification",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 02 Verification Queue",
    "node": "4132:31116"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Queue: no selection or bulk assign",
    "kind": "portal",
    "src": "img/portal-verification.jpg"
   },
   {
    "caption": "02 Verification Queue",
    "kind": "figma",
    "src": "img/figma-verification.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Row selection and an \"Assign to…\" action (requests someone is already reviewing are skipped by the API).",
  "note": "Merged 29 Nov 2026: MomIQ-Admin PR 27. Checkboxes in the queue list (Pending review, In review) + \"Assign n requests\" bar with a verifier picker (active staff whose role can review), confirm, and a result that names skipped requests.",
  "now": "The queue has no way to select several requests and give them to one verifier.",
  "order": 4,
  "owner": "",
  "page": "Verification Queue",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-03 (bulk assignment)"
  ],
  "srs": "FR-ADM-03 (bulk assignment)",
  "status": "done",
  "title": "Bulk assign verification requests",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "verification-bulk-assign"
 },
 {
  "api": "POST /admin/verifications/{id}/revoke",
  "area": "Verification",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 02 Verification Queue",
    "node": "4132:31116"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Verification queue today",
    "kind": "portal",
    "src": "img/portal-verification.jpg"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "A Revoke action on a verified request with a reason and confirm step.",
  "note": "Merged 29 Nov 2026: MomIQ-Admin PR 27. Approved requests show a \"Verified badge\" panel: preset reason she sees in the app (or Other + text), optional detail and internal note, preview, confirm; 409 when someone revoked it first is shown and the queue refreshes.",
  "now": "No way to withdraw a badge (for example after fraudulent documents).",
  "order": 5,
  "owner": "",
  "page": "Verification Queue",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-03"
  ],
  "srs": "FR-ADM-03",
  "status": "done",
  "title": "Revoke a Verified badge",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "verification-revoke"
 },
 {
  "api": "POST /v1/app/auth/register/complete, POST /v1/app/auth/login",
  "area": "Anti-abuse",
  "effort": "M",
  "evidence": [
   "api/app/Http/Middleware/GeoFence.php:27",
   "api/app/Modules/Verification/Http/Resources/AdminVerificationResource.php:23",
   "api/app/Modules/Auth/Services/TokenService.php:38"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "The app would send a stable device identifier header on sign-up and login (/v1/app/auth/register/*, /v1/app/auth/login)",
  "needed": "Store a hashed device identifier at sign-up and login as a fraud signal (SEC-13).",
  "note": "API PR #74 (https://github.com/mintboxstudio/momiq-api/pull/74): optional deviceId on signup-complete and login; keyed hash stored in users.signup_device_hash and refresh_tokens.device_hash (kept through refresh). Raw value never stored; no admin exposure. App must send deviceId to use it. CI green; awaiting merge.",
  "now": "Sri Lanka geo-fence, +94 OTP, duplicate-NIC flag and post/report rate limits exist; no device identifier is collected, so several accounts from one phone are not detected.",
  "order": 6,
  "owner": "",
  "page": "Verification Queue",
  "phase": "P1",
  "req_ids": [
   "SEC-13"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "review",
  "title": "Record device fingerprint signals",
  "updatedAt": "2026-12-03T12:30:00Z",
  "work_on": [
   "api"
  ],
  "id": "device-fingerprint-signals"
 },
 {
  "api": "POST /v1/admin/verifications/{id}/revoke",
  "area": "Verification",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Verification/Actions/RevokeVerification.php:29",
   "api/app/Modules/Moderation/Models/PenaltyRule.php:22",
   "api/app/Modules/Moderation/Services/PenaltyService.php:39"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "When revoking for document fraud, count a verification violation and apply the matching step of the 'verification' penalty ladder (FR-ENF-05).",
  "note": "API PR #74 (https://github.com/mintboxstudio/momiq-api/pull/74): every revoke applies the next step of the 'verification' penalty ladder (count = her revoked requests), member notified. Nothing happens until an admin sets up verification rules. A restrict_posting step without an end date stays until staff lift it. CI green; awaiting merge.",
  "now": "Revoke removes the badge and points and notifies her. Admins can set a 'verification' penalty ladder, but no code ever applies it (only the 'forum' ladder is used).",
  "order": 7,
  "owner": "",
  "page": "Verification Queue",
  "phase": "P1",
  "req_ids": [
   "FR-VER-11"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "review",
  "title": "Apply penalty rules when a verification is revoked for fraud",
  "updatedAt": "2026-12-03T12:30:00Z",
  "work_on": [
   "api"
  ],
  "id": "revoke-applies-penalty-rules"
 },
 {
  "api": "GET /v1/admin/verifications",
  "area": "Verification",
  "effort": "S",
  "evidence": [
   "admin/features/verification/components/queue-list.tsx:80",
   "admin/features/verification/components/live-verification-view.tsx:300",
   "api/app/Modules/Verification/Enums/VerificationRequestStatus.php:14"
  ],
  "figma": [
   {
    "label": "Admin / 02 Verification Queue",
    "node": "4132:31116"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "A working Flagged filter (for example mapped to needs_info, or a new flagged status).",
  "note": "Flagged tab removed (not in the SRS; it was disabled and never worked). The Flag action stays (sends request-info). Admin PR #37: https://github.com/mintboxstudio/MomIQ-Admin/pull/37 — awaiting merge.",
  "now": "Flag sends request-info (needs_info), but the Flagged tab is disabled with the API; there is no 'flagged' request status.",
  "order": 8,
  "owner": "",
  "page": "Verification Queue",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "S",
  "status": "review",
  "title": "Verification queue: Flagged tab",
  "updatedAt": "2026-12-03T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "verification-flagged-tab"
 },
 {
  "api": "GET /v1/admin/verifications (waitingHours); POST /v1/admin/verifications/{id}/reject|request-info (reasonCode)",
  "area": "Verification",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Verification/Http/Resources/AdminVerificationResource.php:56-57",
   "api/app/Modules/Verification/Http/Controllers/Admin/VerificationAdminController.php:186-209",
   "admin/features/verification/presentation.ts:39",
   "admin/features/verification/components/live-verification-view.tsx:288-304"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Regenerate contracts, show waiting time with an overdue badge (using the backlog-hours setting), and send reasonCode with the optional note.",
  "note": "Admin PR #37 (https://github.com/mintboxstudio/MomIQ-Admin/pull/37): waiting time shown, reject/flag send reasonCode + optional message to the mother; 'Other' requires a message. Overdue badge not shipped (Verifier roles can't read the backlog-hours setting). CI green, checked locally with screenshots. Awaiting merge.",
  "now": "The API returns waitingHours per request (SLA indicator) and accepts reasonCode. The portal's generated contracts lack waitingHours, it always shows 'Waiting Not available', and reject/request-info send the reason label as note without reasonCode.",
  "order": 9,
  "owner": "",
  "page": "Verification Queue",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-03"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "review",
  "title": "Verification queue: show waiting time and send reason codes",
  "updatedAt": "2026-12-03T12:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "verification-sla-reason-codes"
 },
 {
  "api": "GET /admin/appeals · POST /admin/appeals/{id}/decide",
  "area": "Moderation",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 03 Moderation",
    "node": "4132:31408"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Moderation tabs: no Appeals",
    "kind": "portal",
    "src": "img/portal-moderation.jpg"
   },
   {
    "caption": "03 Moderation",
    "kind": "figma",
    "src": "img/figma-moderation.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "An Appeals tab with the pending appeals and Uphold / Overturn actions.",
  "note": "Merged: https://github.com/mintboxstudio/MomIQ-Admin/pull/19 (with the 409 refresh fix).",
  "now": "The Moderation page only has Open reports, Posts, Comments, Auto-flagged and Resolved today. Mothers can appeal a penalty in the app, but staff have nowhere to see or decide appeals.",
  "order": 10,
  "owner": "",
  "page": "Moderation",
  "priority": "High",
  "req_ids": [
   "FR-ADM-04 (appeal handling)"
  ],
  "srs": "FR-ADM-04 (appeal handling)",
  "status": "done",
  "title": "Appeals: list and decide",
  "updatedAt": "2026-11-28T14:30:00.000Z",
  "work_on": [
   "admin"
  ],
  "id": "moderation-appeals"
 },
 {
  "api": "GET /admin/moderation/reports · POST …/resolve-member · GET /admin/moderation/quiz-queue · POST …/resolve-quiz-question",
  "area": "Moderation",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 03 Moderation",
    "node": "4132:31408"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Only post and comment reports",
    "kind": "portal",
    "src": "img/portal-moderation.jpg"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Queues for member reports and quiz-question reports, with their resolve actions.",
  "note": "Merged 28 Nov 2026: MomIQ-Admin PR 20 (https://github.com/mintboxstudio/MomIQ-Admin/pull/20). Members filter + panel (uphold with optional strike, dismiss), Quiz questions queue with editor link; also fixes member reports showing as Post and report times 5.5h off.",
  "now": "Only post and comment reports are shown. Reports on a member's profile and on quiz questions reach the API but not the portal.",
  "order": 11,
  "owner": "",
  "page": "Moderation",
  "priority": "High",
  "req_ids": [
   "FR-ADM-04"
  ],
  "srs": "FR-ADM-04",
  "status": "done",
  "title": "Reports about members and quiz questions",
  "updatedAt": "2026-11-28T14:30:00.000Z",
  "work_on": [
   "admin"
  ],
  "id": "moderation-member-quiz-reports"
 },
 {
  "api": "GET /v1/admin/moderation/queue",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/components/moderation-toolbar.tsx:43",
   "api/app/Modules/Moderation/Http/Controllers/Admin/ModerationAdminController.php:50"
  ],
  "extra_reason": "FR-ENF-03 asks for a queue with status; the Auto-flagged and Resolved-today tabs come from the design.",
  "figma": [
   {
    "label": "Admin / 03 Moderation",
    "node": "4132:31408"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Working Auto-flagged and Resolved today tabs with counts.",
  "note": "Done: API #75 + Admin #38 (both merged 2026-12-04). Auto-flagged and Resolved today tabs are enabled; resolved cards are read-only.",
  "now": "Both tabs are disabled with the API; the queue endpoint has no auto-flagged or resolved filter.",
  "order": 12,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "S",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Moderation: Auto-flagged and Resolved today tabs",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "moderation-autoflag-resolved"
 },
 {
  "api": "POST /v1/admin/moderation/{post|comment}/{id}/resolve; POST /v1/admin/moderation/{post|comment}/{id}/resolve {action: remove, strike?, reason?}",
  "area": "Moderation",
  "effort": "M",
  "evidence": [
   "admin/features/moderation/components/moderation-action-panel.tsx:76",
   "admin/features/moderation/components/moderation-action-panel.tsx:125",
   "admin/features/moderation/components/live-moderation-view.tsx:166",
   "admin/features/moderation/components/live-moderation-view.tsx:189",
   "api/app/Modules/Moderation/Http/Controllers/Admin/ModerationAdminController.php:144",
   "api/app/Modules/Moderation/Actions/ModerateContent.php:71",
   "api/routes/api.php:317",
   "api/app/Modules/Moderation/Http/Controllers/Admin/ModerationAdminController.php:147-154",
   "admin/features/moderation/components/live-moderation-view.tsx:202"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Wire Remove to POST /admin/moderation/{type}/{id}/resolve (action remove, optional strike with reason so the ladder applies) and make Warn/Suspend also resolve the reports so reporters get the outcome. Also: Enable Remove (with optional strike and reason) calling the resolve endpoint, close the report, and refresh the queue.",
  "note": "Done: API #75 + Admin #38 (both merged 2026-12-04). Remove takes the content down, with an optional strike. Warn and Suspend now remove the content, close the reports and issue the penalty in one atomic call. Staff can restore removed content. Bugs fixed before merge: Dismiss no longer un-removes content, Remove is safe to repeat (no double counts, points or notices), and the labels now read 'Suspend account for 7 days' and 'Remove content'.",
  "now": "For a reported post or answer the portal offers Warn, Suspend 7 days and 'Remove permanently', but Remove is disabled and never calls the API. Warn and Suspend issue a penalty but leave the reports open, so reporters are never told the outcome and the strike ladder is never used. Also: The API resolves a reported post/comment with action remove (optionally with a strike). In the portal the 'Remove permanently' option is disabled for live reports and the decision handler ignores it, so staff can only dismiss, warn or suspend; the report stays open after a warning or suspension.",
  "order": 13,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-02",
   "FR-ENF-03",
   "FR-ENF-04",
   "FR-ADM-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "done",
  "title": "Remove a reported post or answer from the Moderation page",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "moderation-remove-reported-content"
 },
 {
  "api": "GET /v1/admin/moderation/queue",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/presentation.ts:28",
   "admin/features/moderation/components/report-card.tsx:84",
   "api/app/Modules/Moderation/Http/Controllers/Admin/ModerationAdminController.php:63"
  ],
  "figma": [
   {
    "label": "Admin / 03 Moderation",
    "node": "4132:31408"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Each queue item shows status, reason, the reported content, report count and history (FR-ENF-03). The queue already returns status, reasons, excerpt, report count and active strikes; add the author's prior penalty history if it is not reachable from the card.",
  "note": "Done: API #75 + Admin #38 (both merged 2026-12-04). Report cards now show the author's strike and penalty history. The author's level/badge (FR-FOR-08) is still missing; it is tracked in its own gap, moderation-card-level-badge.",
  "now": "With the API, each report card shows the username and active strikes only. Level and points show '—', the post category shows 'Channel not available', and a reported comment shows 'Conversation context not available'. The queue endpoint returns only id, type, status, excerpt, author (id, username, strikes), report count, reasons and first report time.",
  "order": 13.1,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-03",
   "FR-FOR-08"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "done",
  "title": "Moderation cards: reported content, report count and history",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "moderation-report-card-context"
 },
 {
  "api": "GET/POST/PATCH /v1/admin/forum/categories",
  "area": "Forum",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/components/live-moderation-view.tsx:36",
   "admin/features/admin-api/components/management-configs.ts:52",
   "api/app/Modules/Forum/Http/Controllers/Admin/ForumCategoryAdminController.php:24"
  ],
  "figma": [
   {
    "label": "Admin / 03f Moderation — Community post categories (overlay)",
    "node": "4132:31679"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Admins can add, rename, reorder and deactivate categories (FR-ADM-04, FR-FOR-02). The current sheet appears to do all four (reorder by sort number); confirm and close if so.",
  "note": "Checked 03/12/2026 on dev: the Discussion boards sheet adds, renames, reorders (sort number) and deactivates categories. No change needed.",
  "now": "Moderation's 'Discussion boards' sheet is the generic record table (id, name, slug, sort order, active) with add and edit forms. Reordering means typing sort numbers one row at a time, and there are no post counts because the admin categories endpoint doesn't return any.",
  "order": 13.2,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-04",
   "FR-FOR-02"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "done",
  "title": "Community post categories: add, rename, reorder, deactivate",
  "updatedAt": "2026-12-03T18:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "forum-categories-drawer"
 },
 {
  "api": "GET /v1/admin/moderation/queue",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/presentation.ts:48"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin",
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Return the author's level/badge in GET /v1/admin/moderation/queue (additive field) and show it on the report card.",
  "note": "Found in the SRS check on 2026-12-04, after #75/#38.",
  "now": "Report cards show no level or badge for the author. The admin sets rank to empty and points to 0 (presentation.ts reportToCard), and the moderation queue does not return the author's level.",
  "order": 13.3,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-FOR-08"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Report cards: show the author's level and badge",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "moderation-card-level-badge"
 },
 {
  "api": "GET /v1/admin/penalty-rules",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/components/moderation-toolbar.tsx:82"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Load the penalty rules (the same ones Settings edits) and show the actual ladder, so moderators see what the next strike will trigger.",
  "note": "Found in the SRS check on 2026-12-04, after #75/#38.",
  "now": "The strike-ladder widget and the 'Rules & strikes' popover in the moderation panel show fixed text. They don't read the penalty rules set in Settings.",
  "order": 13.4,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Moderation: strike ladder and Rules popover use real penalty rules",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "moderation-strike-ladder-live"
 },
 {
  "api": "GET /v1/admin/moderation/queue",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/components/live-moderation-view.tsx:78"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-admin",
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Add paging (with a total count) to GET /v1/admin/moderation/queue, additively, and page through it in the admin queue.",
  "note": "Found in the SRS check on 2026-12-04, after #75/#38. Not urgent at current volumes.",
  "now": "The moderation queue returns at most 100 items and has no paging, so older reports beyond that are not shown, and the pill counts stop at 100.",
  "order": 13.5,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-03"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Moderation queue: paging past 100 items",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "moderation-queue-paging"
 },
 {
  "api": "POST /v1/admin/moderation/{type}/{id}/restore",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/moderation/services/restore-service.ts"
  ],
  "extra_reason": "Restore content, the Quiz questions/Appeals tabs and strike-on-remove are not in SRS v2.1; they were built in #75/#38.",
  "figma": [],
  "finding": "extra",
  "images": [],
  "layers": [
   "srs-admin",
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Client to confirm: (1) keep restore, the extra tabs and strikes? (2) should restoring content also lift the strike given with it?",
  "note": "Found in the SRS check on 2026-12-04, after #75/#38.",
  "now": "Staff can restore removed content, but the strike given with the removal stays on the member's account. Restore, the extra queue tabs and strike-on-remove are not in the SRS.",
  "order": 13.6,
  "owner": "",
  "page": "Moderation",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "",
  "status": "decision",
  "tags": [
   "extra-work"
  ],
  "title": "Moderation: restore, extra tabs and strikes — client to confirm",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "moderation-restore-keeps-strike"
 },
 {
  "api": "POST /admin/strikes/{id}/revoke · POST /admin/penalties/{id}/revoke",
  "area": "Moderation",
  "evidence": [],
  "extra_reason": "FR-ENF-07/08 cover overturning a penalty through an appeal only; no separate admin undo is stated.",
  "figma": [
   {
    "label": "Admin / 03 Moderation",
    "node": "4132:31408"
   }
  ],
  "group": "portal",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Revoke buttons on a member's strikes and penalties (audited).",
  "noImageReason": "Nothing to show in the portal: the action doesn't exist there yet.",
  "note": "Merged 28 Nov 2026: MomIQ-Admin PR 20 (Strikes and penalties on the member profile with Undo), momiq-api PR 64 (409 strike_not_active when a strike is already undone or expired) and MomIQ-Admin PR 21 (the portal closes the form and refreshes on that 409, as for penalties).",
  "now": "Staff can issue strikes and penalties but can't withdraw one.",
  "order": 14,
  "owner": "",
  "page": "Users",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-04"
  ],
  "srs": "FR-ADM-04",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Undo a strike or penalty given by mistake",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "moderation-undo"
 },
 {
  "api": "POST /admin/members/{id}/points/adjust",
  "area": "Users",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 04a User Profile",
    "node": "4132:25723"
   },
   {
    "label": "Admin / 04b Users — Edit drawer (overlay)",
    "node": "4132:25937"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Edit user: points and Apply disabled",
    "kind": "portal",
    "src": "img/portal-user-edit.jpg"
   },
   {
    "caption": "04a User Profile",
    "kind": "figma",
    "src": "img/figma-user-profile.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Wire the points control to the API (up to 1000 at a time, with a reason) and show the real level and points.",
  "note": "Merged 28 Nov 2026: MomIQ-Admin PR 22 (Adjust on the Level & points card: add/remove 1–1000 with a reason, preview, confirm) and momiq-api PR 65 (points, level and next level on GET /admin/members/{id}, so the card shows real figures).",
  "now": "The profile shows \"Level & points: Not available\". The Edit user drawer has a points control and Apply, but they're disabled.",
  "order": 15,
  "owner": "",
  "page": "Users",
  "priority": "High",
  "req_ids": [
   "FR-ADM-02 (manage points where authorised)"
  ],
  "srs": "FR-ADM-02 (manage points where authorised)",
  "status": "done",
  "title": "Adjust a mother's points",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "users-points"
 },
 {
  "api": "POST /admin/members/{id}/sessions/revoke",
  "area": "Users",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 04a User Profile",
    "node": "4132:25723"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Profile: no sign-out action",
    "kind": "portal",
    "src": "img/portal-user-profile.jpg"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "Signing a mother out ends her app sessions; the app must handle the forced sign-out",
  "needed": "A \"Sign out everywhere\" action with a confirm step.",
  "note": "Merged 28 Nov 2026: MomIQ-Admin PR 22 (Sign out of all devices in the profile's Account section, with a confirm dialog; audited).",
  "now": "No action on the profile. Needed for a lost phone or a taken-over account.",
  "order": 16,
  "owner": "",
  "page": "Users",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-02"
  ],
  "srs": "FR-ADM-02",
  "status": "done",
  "title": "Sign a mother out of all devices",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "users-signout"
 },
 {
  "api": "POST /admin/members/{id}/message",
  "area": "Users",
  "evidence": [],
  "extra_reason": "FR-NOT-06 covers segment announcements; a one-to-one message is not asked for, and FR-ADM-13 rules out manual congratulations.",
  "figma": [
   {
    "label": "Admin / 04a User Profile",
    "node": "4132:25723"
   }
  ],
  "group": "decision",
  "images": [
   {
    "caption": "Profile today",
    "kind": "portal",
    "src": "img/portal-user-profile.jpg"
   }
  ],
  "layers": [
   "figma-admin"
  ],
  "mobile_impact": "",
  "needed": "Decide what this is for. FR-ADM-13 rules out manual delivery congratulations; a general one-to-one message would be allowed.",
  "note": "Decided 28 Nov 2026: \"Send wish\" became \"Send message\" (title + message; push, in-app inbox and email), not a greeting card, since admins don't send delivery congratulations (FR-ADM-13). Merged: MomIQ-Admin PR 22 (profile and Users list row). Delivery depends on the API's queue worker running.",
  "now": "The Users \"Send wish\" drawer is disabled. The API can message one mother (push, inbox and email).",
  "order": 17,
  "owner": "",
  "page": "Users",
  "priority": "Low",
  "req_ids": [
   "FR-ADM-13 · FR-NOT-02 (administrator messages)"
  ],
  "srs": "FR-ADM-13 · FR-NOT-02 (administrator messages)",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Message one mother (\"Send wish\")",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "users-message"
 },
 {
  "api": "POST /v1/admin/members/{member}/penalties · POST /v1/admin/members/{member}/strikes; POST /v1/admin/members/{id}/penalties",
  "area": "Moderation",
  "effort": "M",
  "evidence": [
   "admin/features/users/user-drawers.tsx:42",
   "admin/features/users/hooks/use-users.ts:16",
   "admin/features/moderation/components/member-sanctions.tsx:44",
   "api/app/Modules/Moderation/Http/Controllers/Admin/PenaltyAdminController.php:90",
   "api/app/Modules/Moderation/Http/Controllers/Admin/ModerationAdminController.php:221",
   "api/routes/api.php:327",
   "api/app/Modules/Moderation/Http/Controllers/Admin/PenaltyAdminController.php:94-97",
   "admin/features/users/user-drawers.tsx:38-50",
   "admin/features/moderation/model.ts:16-32",
   "admin/features/moderation/components/live-moderation-view.tsx:188-202"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin",
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Add actions on the member profile: give a strike, warn, restrict posting (with or without end date), suspend for a chosen number of days, ban, each with reason, scope and optional point deduction, using the existing endpoints. Also: A penalty action on the user profile (and in the moderation panel) with action, scope, duration and reason, using the existing endpoint; show the result in Strikes and penalties.",
  "note": "SRS check 2026-12-04: still open. Client to decide: (1) should suspend be a login lock or a posting restriction? (2) may staff warn or ban without removing the content? (3) which suspension lengths should be offered?",
  "now": "Since API #75 + Admin #38 (merged 2026-12-04), the moderation panel can issue a warning or a 7-day suspension, but only together with removing the reported content (one atomic call). Ban, restrict posting and choosing the suspension length are still not offered. Suspend locks the account so the member can't sign in.",
  "order": 18,
  "owner": "",
  "page": "Users",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-03",
   "FR-ENF-04",
   "FR-ADM-02",
   "FR-ADM-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Restrict, suspend, ban or give a strike from a mother's profile",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "users-penalties-and-strikes"
 },
 {
  "api": "GET /v1/admin/members/{member}",
  "area": "Users",
  "effort": "M",
  "evidence": [
   "admin/features/users/presentation.ts:54",
   "admin/components/organisms/user-profile-detail.tsx:149",
   "admin/components/organisms/user-profile-detail.tsx:357"
  ],
  "figma": [
   {
    "label": "Admin / 04a User Profile",
    "node": "4132:25723"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "'View profile' (FR-ADM-02): show the mother's stored profile data that now falls back to 'Not available' (income, child birth dates, allergies, language) and her verification submission with documents.",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Not in the SRS (not planned): last active, consent version, community and quiz counts, moderation history counts and 7-day recent activity.",
  "now": "Profile shows name, contact, child count and strikes; last active, consent version, language, income, child birth dates, community activity, quizzes completed, verification documents and recent activity fall back to 'Not available'.",
  "order": 19,
  "owner": "",
  "page": "Users",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-02"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "User profile: show the stored profile and verification documents",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "user-profile-details"
 },
 {
  "api": "new: PATCH /v1/admin/members/{member}",
  "area": "Users",
  "effort": "M",
  "evidence": [
   "admin/features/users/user-drawers.tsx:39",
   "api/routes/api.php:264"
  ],
  "extra_reason": "FR-ADM-02 lists list, search, filter, view, suspend, ban and manage points; editing profile, level override and internal notes are not stated.",
  "figma": [
   {
    "label": "Admin / 04b Users — Edit drawer (overlay)",
    "node": "4132:25937"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Edit full name, username, phone, children (add child), verification status, account status, level override, and an internal note saved to the Audit Log; Save changes. (Points +/- is already done under users-points.)",
  "note": "",
  "now": "Edit drawer is read-only ('Editing is not available yet'); the API has no PATCH /admin/members/{id}.",
  "order": 20,
  "owner": "",
  "page": "Users",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "tags": [
   "extra-work"
  ],
  "title": "Edit user drawer: save profile, status and level override",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "users-edit-drawer"
 },
 {
  "api": "GET /v1/admin/members; GET /v1/admin/members?accountStatus&verificationStatus&level&profileComplete",
  "area": "Users",
  "effort": "M",
  "evidence": [
   "admin/features/users/live-users-view.tsx:46",
   "admin/components/organisms/users-filters.tsx:43",
   "api/app/Modules/Admin/Http/Controllers/MemberController.php:35",
   "api/app/Modules/Admin/Http/Controllers/MemberController.php:38-81",
   "admin/features/users/live-users-view.tsx:34-46",
   "admin/components/organisms/users-filters.tsx:43-48"
  ],
  "figma": [
   {
    "label": "Admin / 04 User Management",
    "node": "4132:25218"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin",
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Connect the filter bar to the accountStatus, verificationStatus, level and profileComplete query parameters the API already supports (FR-ADM-02), and remove the child-age and pregnancy placeholders.",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Not in the SRS (not planned): Child age and Pregnancy filters and the Life stage column.",
  "now": "Filters are shown disabled ('Server-side status filters are not available yet') although the API already filters by accountStatus, verificationStatus and level; child age and pregnancy filters and the Life stage column have no API data. Also: The API already filters members by account status, verification status, level and profile completion, but the portal renders the filter bar with 'unsupported' (all disabled) and only sends the search text and page.",
  "order": 21,
  "owner": "",
  "page": "Users",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-02"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Users list: status, verification, level and profile-completion filters",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "users-list-filters"
 },
 {
  "api": "POST/PUT /v1/admin/quizzes",
  "area": "Quizzes",
  "effort": "M",
  "evidence": [
   "admin/components/organisms/quiz-publishing-settings.tsx:47",
   "admin/components/organisms/quiz-publishing-settings.tsx:226",
   "admin/components/organisms/quiz-details-form.tsx:102",
   "api/app/Modules/Gamification/Http/Controllers/Admin/QuizAdminController.php:121"
  ],
  "extra_reason": "FR-CNT-01 / FR-QZ give only an entitlement level (all or verified). Cohorts and estimated reach resemble Phase 2 targeting (FR-SRV-03).",
  "figma": [
   {
    "label": "Admin / 05 Quiz Creation",
    "node": "4132:25480"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "Cohort targeting would change which quizzes /v1/app/quizzes returns.",
  "needed": "Audience: verified only plus cohorts (2nd/3rd trimester, child 0–1 y, 1–3 y, All), Board/topic tags, estimated reach.",
  "note": "",
  "now": "With the API, the audience cohorts and topic picker are disabled ('Cohort targeting is not available yet'); only verified-only/all is saved; no reach estimate. The API quiz has no cohort or topic fields.",
  "order": 22,
  "owner": "",
  "page": "Quizzes & Polls",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "tags": [
   "extra-work"
  ],
  "title": "Quizzes: audience cohorts, topics and estimated reach",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "quiz-audience-targeting"
 },
 {
  "api": "POST /admin/articles · PATCH /admin/articles/{id} · DELETE /admin/articles/{id} (unused)",
  "area": "Content",
  "evidence": [],
  "extra_reason": "FR-ADM-05 is met by content items; tidying the old endpoints is not an SRS requirement.",
  "figma": [
   {
    "label": "Admin / 06 Specialist Content",
    "node": "4132:26238"
   }
  ],
  "group": "decision",
  "images": [],
  "layers": [
   "figma-admin"
  ],
  "mobile_impact": "Articles the mobile app still reads; affects the app's article screens",
  "needed": "Decide: add create/edit for the older articles, or move the app to the newer content items.",
  "noImageReason": "A data question rather than a screen.",
  "note": "Decided 30 Nov 2026 (SRS has one content model, Figma one Specialist Content list): use Specialist Content only. Merged: MomIQ-Admin PR 28. Messages and Home banner \"Article\" pickers list published Specialist Content (sent as content links the app already opens); banners already linked to an older article keep it; clear error if the linked item is removed before sending. Note: Specialist Content opens only for mothers who can see featured content (verified by default); older articles opened for everyone.",
  "now": "The app's article list (and the Messages article picker) use the older articles. Specialist Content edits the newer content items, so the older articles can't be created or edited in the portal.",
  "order": 23,
  "owner": "",
  "page": "Specialist Content",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-05"
  ],
  "srs": "FR-ADM-05",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Articles the mobile app reads",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "legacy-articles"
 },
 {
  "api": "POST/PATCH /v1/admin/content-items",
  "area": "Content",
  "effort": "S",
  "evidence": [
   "admin/features/admin-api/components/new-article-view.tsx:269"
  ],
  "extra_reason": "Categories (FR-CNT-03) and the disclaimer (FR-CNT-04) are covered elsewhere; the Learn-group select and disclaimer preview are design details.",
  "figma": [
   {
    "label": "Admin / 06a Specialist Content — Editor",
    "node": "4132:27679"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "May change how /v1/app content is grouped in the Learn tab.",
  "needed": "Learn tab group select; disclaimer preview linking to Settings > Disclaimer.",
  "note": "",
  "now": "Editor has type, title, category, tags, body, cover, access, publish/schedule and expiry; no Learn tab group field and no disclaimer preview with 'Edit in Settings' link. The API content item has no group field.",
  "order": 24,
  "owner": "",
  "page": "Specialist Content",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "C",
  "status": "decision",
  "tags": [
   "extra-work"
  ],
  "title": "Specialist content editor: Learn tab group and disclaimer note",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "content-learn-group-disclaimer"
 },
 {
  "api": "GET /v1/admin/pregnancy-weeks, PUT /v1/admin/pregnancy-weeks/{week}",
  "area": "Pregnancy tracker",
  "effort": "S",
  "evidence": [
   "admin/features/admin-api/components/management-configs.ts:91-104",
   "admin/features/admin-api/components/management-panel.tsx:172-200",
   "api/app/Modules/Tracker/Http/Controllers/Admin/PregnancyWeekAdminController.php:121-123"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "A proper week editor: multi-select of discussion boards by name prefilled from forumCategories, plus the text sections (development, tips, nutrition, what to expect).",
  "note": "",
  "now": "Weeks are edited in a generic schema form inside a side sheet; forum categories are typed as numeric ids, the current links are not shown or prefilled, and the table shows only size/length/weight.",
  "order": 25,
  "owner": "",
  "page": "Specialist Content",
  "phase": "P1",
  "req_ids": [
   "FR-PRG-07",
   "FR-PRG-03"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Pregnancy week editor: pick forum categories by name",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "pregnancy-week-editor-categories"
 },
 {
  "api": "PUT /v1/admin/pregnancy-weeks/{week}",
  "area": "Pregnancy tracker",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Tracker/Http/Controllers/Admin/PregnancyWeekAdminController.php:107-141",
   "api/app/Modules/Tracker/Models/PregnancyWeek.php:70",
   "admin/features/admin-api/components/management-configs.ts:91-104"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "GET /v1/app/me/pregnancy and /pregnancy-weeks/{week}: imagePath becomes a usable signed URL.",
  "needed": "Accept an uploaded image (content-media upload) on PUT /admin/pregnancy-weeks/{week}, return a signed URL to the app, and add the picker to the Pregnancy weeks editor.",
  "note": "",
  "now": "pregnancy_weeks.image_path exists and is returned as a raw path, but the admin update endpoint does not accept an image and no admin screen sets it.",
  "order": 26,
  "owner": "",
  "page": "Specialist Content",
  "phase": "P1",
  "req_ids": [
   "FR-PRG-03"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Let admins set the weekly picture in pregnancy week content",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "pregnancy-week-image"
 },
 {
  "api": "PATCH /v1/admin/content-items/{id} (isFeatured, featuredOrder)",
  "area": "Home feed",
  "effort": "S",
  "evidence": [
   "admin/features/home-feed/components/home-feed-view.tsx:393",
   "api/app/Modules/Content/Actions/SaveContentItem.php:29"
  ],
  "figma": [
   {
    "label": "Admin / 07c Home Feed — Featured",
    "node": "4132:27895"
   },
   {
    "label": "Admin / 07d Home Feed — Add featured item (overlay)",
    "node": "4132:31086"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "figma-admin"
  ],
  "mobile_impact": "",
  "needed": "Admins can mark content as featured and schedule it (FR-CNT-05): an 'Add featured item' action with featured from/to dates. Check whether the API supports a featured date window.",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Not in the SRS (not planned): drag to reorder featured items.",
  "now": "Featured tab is a read-only table of featured content with a link to Specialist Content; no add or ordering.",
  "order": 27,
  "owner": "",
  "page": "Home Feed & Banners",
  "phase": "P1",
  "req_ids": [
   "FR-CNT-05"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Home feed Featured: add and schedule featured items",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "home-featured-order"
 },
 {
  "api": "Missing: delivery stats on GET /admin/announcements or a report endpoint",
  "area": "Messages",
  "evidence": [],
  "extra_reason": "FR-NOT-05 / DR-11 ask to store delivery status per channel, not for an admin report.",
  "figma": [
   {
    "label": "Admin / 08b Messages — Delivery report (overlay)",
    "node": "4132:28076"
   }
  ],
  "group": "api",
  "images": [
   {
    "caption": "Sent and scheduled list",
    "kind": "portal",
    "src": "img/portal-messages-list.jpg"
   },
   {
    "caption": "08b Delivery report",
    "kind": "figma",
    "src": "img/figma-messages-report.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "API: per-channel delivery counts (push, in-app, email; delivered, failed, opened). Portal: the delivery report overlay.",
  "note": "Done 30 Nov 2026: API momiq-api#67 + portal MomIQ-Admin#29 merged. Report button on sent messages opens the side panel: push and email Sent / Failed / Skipped, in-app Sent / Read; older messages rebuilt from inbox items or \"Not recorded\". On demo, push and email numbers fill in only once the queue runs (on hold until AWS).",
  "now": "The Sent and scheduled list shows one \"Reached\" number per message.",
  "order": 28,
  "owner": "",
  "page": "Messages",
  "priority": "Low",
  "req_ids": [
   "FR-NOT-05 (delivery status per channel)"
  ],
  "srs": "FR-NOT-05 (delivery status per channel)",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Message delivery report",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "message-delivery-report"
 },
 {
  "api": "GET/POST /v1/admin/announcements",
  "area": "Notifications",
  "effort": "S",
  "evidence": [
   "admin/features/messages/message-history.tsx:59",
   "admin/features/messages/message-composer.tsx:45",
   "api/app/Modules/Notifications/Http/Controllers/Admin/AnnouncementAdminController.php:81"
  ],
  "extra_reason": "FR-NOT-06 only says admins send targeted announcements; tabs, search and saved drafts are not stated.",
  "figma": [
   {
    "label": "Admin / 08 Messages",
    "node": "4132:26343"
   },
   {
    "label": "Admin / 08a Messages — Compose",
    "node": "4132:27967"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Tabs All/Sent/Scheduled/Draft with counts, search, server-saved drafts, and 'New message' opening the composer.",
  "note": "",
  "now": "Messages page shows the composer and a 'Sent and scheduled' table; drafts are kept only in browser storage; no All/Sent/Scheduled/Draft tabs or search. API announcements have no draft status.",
  "order": 29,
  "owner": "",
  "page": "Messages",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "C",
  "status": "todo",
  "tags": [
   "extra-work"
  ],
  "title": "Messages list: status tabs, search and saved drafts",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "messages-list-tabs-drafts"
 },
 {
  "api": "PATCH /v1/admin/inquiries/{inquiry}",
  "area": "Support",
  "effort": "S",
  "evidence": [
   "admin/features/inquiries/components/inquiries-view.tsx:425",
   "api/app/Modules/Inquiries/Http/Requests/UpdateInquiryRequest.php:21"
  ],
  "figma": [
   {
    "label": "Admin / 13 Inquiries & Bug reports",
    "node": "4132:31945"
   }
  ],
  "finding": "partial",
  "images": [],
  "layers": [
   "figma-admin"
  ],
  "mobile_impact": "",
  "needed": "A staff picker so a manager can give an inquiry to a named colleague (the design's 'Assigned to: Kasun S. / Ruwani F.').",
  "note": "",
  "now": "The inquiry drawer offers only 'Assign to me' and 'Unassign'. The API already accepts any staff member's id in assigneeId.",
  "order": 29.5,
  "owner": "",
  "page": "Inquiries & bug reports",
  "phase": "P1",
  "req_ids": [
   "FR-NOT-08",
   "FR-ADM-10"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Inquiries: assign to another staff member",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "inquiries-assign-to-staff"
 },
 {
  "api": "POST /admin/announcements (same as Messages)",
  "area": "Messages",
  "effort": "S",
  "evidence": [
   "admin/config/navigation.ts:80",
   "admin/config/navigation.ts:105"
  ],
  "extra_reason": "Housekeeping on an old form; no SRS clause.",
  "figma": [],
  "finding": "missing",
  "group": "decision",
  "images": [
   {
    "caption": "Curated Emails placeholder with Announcements button",
    "kind": "portal",
    "src": "img/portal-curated-emails.jpg"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Keep it, or replace it with a link to Messages like Home Feed.",
  "note": "Done 30 Nov 2026: Curated Emails stays a planned placeholder; the old send form is removed (MomIQ-Admin#30 merged). Messages covers one-off emails. Drips and email stats aren't in SRS v2.1: change request if wanted.",
  "now": "Curated Emails is a placeholder; its \"Announcements\" button opens the old basic send form (title, body, verified/pregnant only, sends immediately).",
  "order": 30,
  "owner": "",
  "page": "Curated Emails",
  "phase": "P1",
  "priority": "Low",
  "removed_in_v3": "Removed in v3: the Curated Emails page is not in the v3 admin design",
  "req_ids": [],
  "srs": "FR-NOT-06",
  "srs_priority": "S",
  "status": "done",
  "tags": [
   "extra-work"
  ],
  "title": "Old announcement form on Curated Emails",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "curated-emails-form"
 },
 {
  "api": "GET /admin/notification-templates · PUT …/{key} · DELETE …/{key}",
  "area": "Settings",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 09e Settings — Notifications",
    "node": "4132:28609"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Manage settings: no Notifications tab",
    "kind": "portal",
    "src": "img/portal-settings-drawer.jpg"
   },
   {
    "caption": "09e Settings — Notifications",
    "kind": "figma",
    "src": "img/figma-settings-notifications.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "List the notice templates, edit their text, reset to default.",
  "note": "In review: MomIQ-Admin#34 (opened 2 Dec) adds Settings → Notifications → Templates: edit title and message with placeholder buttons, unknown/missing placeholder check, reset to default, and an 'N edited' badge. Reminders were already done in #31. Tested locally 3 × 31/31. Merged on dev (API #69, Admin #34), 2 Dec 2026.",
  "now": "No screen. The Manage settings drawer has 16 tabs but no Notifications.",
  "order": 31,
  "owner": "",
  "page": "Settings",
  "priority": "High",
  "req_ids": [
   "FR-ADM-07 (notification templates)"
  ],
  "srs": "FR-ADM-07 (notification templates)",
  "status": "done",
  "title": "Notification templates",
  "updatedAt": "2026-12-02T13:30:00Z",
  "work_on": [
   "admin"
  ],
  "id": "notification-templates"
 },
 {
  "api": "Already connected (settings, flags, levels, penalty rules, profile fields, roles, admins, lookups)",
  "area": "Settings",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 09 Settings — Staff & roles",
    "node": "4132:26389"
   },
   {
    "label": "Admin / 09a Settings — Points & levels",
    "node": "4132:28125"
   },
   {
    "label": "Admin / 09c Settings — Access rules",
    "node": "4132:28344"
   }
  ],
  "group": "portal",
  "images": [
   {
    "caption": "Settings page placeholder",
    "kind": "portal",
    "src": "img/portal-settings.jpg"
   },
   {
    "caption": "The settings drawer",
    "kind": "portal",
    "src": "img/portal-settings-drawer.jpg"
   },
   {
    "caption": "09 Settings — Staff & roles",
    "kind": "figma",
    "src": "img/figma-settings-staff.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "Move the drawer's sections onto the Settings page with the Figma layout (staff and roles, points and levels, penalty rules, access rules, profile fields, notifications, feature flags, disclaimer).",
  "note": "Done 2 Dec 2026: MomIQ-Admin#31 merged. Settings page with Figma 09's 8 sections at their own addresses, a 'to review' badge, Save/Discard per form, leave-without-saving prompt, no-access message per role. Drawer extras moved: discussion boards → Moderation, pregnancy weeks → Specialist Content, app feedback → Inquiries, own 2FA/password → Your account. Feature-flag editing fixed (momiq-api#68 + MomIQ-Admin#32); cross-spawn audit fixed (#33). Still to do: each section's Figma table look, notification templates, invite staff.",
  "now": "The Settings page is a \"Scheduled for Phase 2\" placeholder. The working settings sit in a \"Manage settings\" drawer with 16 tabs.",
  "order": 32,
  "owner": "",
  "page": "Settings",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-07"
  ],
  "srs": "FR-ADM-07",
  "status": "done",
  "title": "Settings page as designed",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "settings-page"
 },
 {
  "api": "Missing: invite and accept-invite endpoints (today POST /admin/admins with a password)",
  "area": "Settings",
  "evidence": [],
  "figma": [
   {
    "label": "Admin / 09h Settings — Invite staff (overlay)",
    "node": "4132:30885"
   },
   {
    "label": "Admin / Auth 11 Accept Invite",
    "node": "4132:32691"
   }
  ],
  "group": "api",
  "images": [
   {
    "caption": "Add staff account: password typed by admin",
    "kind": "portal",
    "src": "img/portal-add-staff.jpg"
   },
   {
    "caption": "09h Invite staff",
    "kind": "figma",
    "src": "img/figma-invite-staff.png"
   },
   {
    "caption": "Auth 11 Accept invite",
    "kind": "figma",
    "src": "img/figma-accept-invite.png"
   }
  ],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "API: send an invite email with a one-time link. Portal: Invite staff overlay and Accept invite screen.",
  "note": "In review: API momiq-api#69 (invite email with a one-time link, valid 72 hours; accept creates the account) and portal MomIQ-Admin#34 (Invite staff sheet, Invitations list with an 'N pending' badge, Accept invite page; the typed-password 'Add staff account' is removed). Merge the API PR first. Tested locally 3 × 31/31. Merged on dev (API #69, Admin #34), 2 Dec 2026.",
  "now": "\"Add staff account\" asks for email, role and a password typed by the admin, shared by hand.",
  "order": 33,
  "owner": "",
  "page": "Settings",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-01"
  ],
  "srs": "FR-ADM-01",
  "status": "done",
  "title": "Invite staff by email",
  "updatedAt": "2026-12-02T13:30:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "staff-invite"
 },
 {
  "api": "POST /v1/app/posts/{post}/helpful",
  "area": "Gamification",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Gamification/Listeners/AwardParticipationPoints.php:64",
   "api/app/Modules/Moderation/Actions/ModerateContent.php:91",
   "api/app/Modules/Forum/Http/Controllers/PostController.php:165"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Apply a daily cap to helpful-vote points, and reverse helpful_received points when the content is removed (FR-GAM-06).",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Not in the SRS (not planned): reversing points when an author deletes her own post (FR-GAM-06 says 'removed').",
  "now": "Posts and answers have daily caps and moderator removal reverses their points. Helpful-vote points have no daily cap, are not reversed when the content is removed, and an author who deletes her own post keeps its points.",
  "order": 34,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-GAM-06"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Points: helpful-vote daily cap and reversal on removal",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "points-anti-abuse-holes"
 },
 {
  "api": "PUT /v1/admin/penalty-rules; PATCH /v1/admin/settings; POST /v1/app/{posts|comments|members}/{id}/report · GET /v1/admin/moderation/queue · /v1/admin/settings",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "admin/features/settings/section-content.tsx:51",
   "api/app/Support/Settings/SettingsCatalog.php:46",
   "api/app/Modules/Moderation/Actions/ReportContent.php:110",
   "api/docs/PROGRESS.md:446"
  ],
  "figma": [
   {
    "label": "Admin / 09b Settings — Penalty rules",
    "node": "4132:28239"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin",
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Automatic escalation: when a mother gets N reports within a period, then a chosen action. Also: Settings for 'reports on one member within 7 days' and what it triggers (flag for admin review, or temporary posting restriction), applied when a report is filed; show flagged members in the Moderation queue. Count and action to confirm with the client (listed as open question in PROGRESS).",
  "note": "SRS check 2026-12-04: still open. #75/#38 did not add a per-member report threshold. Waiting on the client for the rule (N reports in how many days) and what it triggers.",
  "now": "Penalty ladder per scope and 'Reports before auto-hide' / review target settings exist; no rule 'N reports within a period, then an action'. Also: Only a single post or answer is auto-hidden after N reports (moderation.auto_hide_reports). Reports against one member across items are not counted.",
  "order": 35,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-06"
  ],
  "srs": "",
  "srs_priority": "C",
  "status": "decision",
  "title": "Penalty rules: automatic escalation by report count",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "penalty-auto-escalation"
 },
 {
  "api": "GET /v1/admin/notification-templates",
  "area": "Notifications",
  "effort": "S",
  "evidence": [
   "admin/features/settings/notification-templates.tsx:1",
   "api/app/Modules/Notifications/Services/NotificationTemplates.php:28"
  ],
  "extra_reason": "FR-ADM-07 asks for editable templates; a CHANNELS column in the list is a design detail.",
  "figma": [
   {
    "label": "Admin / 09e Settings — Notifications",
    "node": "4132:28609"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "CHANNELS column (push / in-app / email) per template, read-only or editable (client to confirm).",
  "note": "",
  "now": "Template editor shows title and body only; API templates have no channel setting.",
  "order": 36,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "C",
  "status": "decision",
  "tags": [
   "extra-work"
  ],
  "title": "Show which channels each notification uses",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "notification-template-channels"
 },
 {
  "api": "momiq:notify-pregnancy-weeks (scheduled job); admin notification templates",
  "area": "Notifications",
  "effort": "S",
  "evidence": [
   "api/app/Console/Commands/NotifyPregnancyWeeks.php:42-47",
   "api/app/Modules/Tracker/Notifications/PregnancyMonthGuide.php:41-46",
   "api/app/Modules/Notifications/Services/NotificationTemplates.php:41-46"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "New push/inbox type (e.g. pregnancy_check_in) the app must route to the tracker.",
  "needed": "Add a check-in notification about every 4 weeks, tailored to the week, sent as push/inbox, with editable wording in Notification templates.",
  "note": "",
  "now": "Daily job sends the new-week push and, every 4 weeks, a monthly guide by email only (never push, and only if her pregnancy email setting is on). No 'How are you feeling?' message.",
  "order": 37,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-PRG-06"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Send the 4-weekly 'How are you feeling?' check-in",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "pregnancy-how-are-you-checkin"
 },
 {
  "api": "PATCH /v1/admin/settings",
  "area": "Platform",
  "effort": "S",
  "evidence": [
   "api/app/Http/Middleware/EnsureSupportedAppVersion.php:12",
   "api/app/Support/Settings/SettingsCatalog.php:59"
  ],
  "figma": [
   {
    "label": "Admin / 09f Settings — Feature flags & app",
    "node": "4132:28805"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "The forced-update threshold (426 app_update_required) becomes editable by staff.",
  "needed": "Minimum Android version and minimum iOS version fields under Feature flags & app.",
  "note": "",
  "now": "Minimum app version lives in config (momiq.app_versions.min), not in admin settings.",
  "order": 38,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Settings: minimum Android and iOS app version",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "app-min-version-setting"
 },
 {
  "api": "POST /v1/app/auth/register",
  "area": "Registration",
  "effort": "S",
  "evidence": [
   "api/routes/api.php:99",
   "api/app/Modules/Auth/Http/Controllers/RegisterController.php:34-36",
   "api/app/Support/Settings/SettingsCatalog.php:75",
   "api/app/Modules/Auth/Http/Controllers/RegisterController.php:34"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "Old app builds using POST /v1/app/auth/register get 403 legacy_register_disabled and must update.; POST /v1/app/auth/register returns 403 legacy_register_disabled; all builds must use register/start + register/complete.",
  "needed": "Once the app build with the one-go sign-up is live, switch the default to 'off' (or remove the route) so the NIC step is always mandatory. Decide when. Also: Default the setting to 'off' (or remove the route) once all app builds use the one-go sign-up, so a NIC is always required.",
  "note": "",
  "now": "POST /auth/register still creates accounts without a NIC; the setting registration.legacy_register defaults to 'on'. Also: POST /v1/app/auth/register creates an account without a NIC, and the setting that allows it defaults to 'on'.",
  "order": 39,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-REG-05",
   "FR-VER-01"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "decision",
  "title": "Turn off the old sign-up that skips the NIC",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "legacy-register-without-nic"
 },
 {
  "api": "new GET/POST/PATCH /v1/admin/lookups/diets; /v1/app/lookups",
  "area": "Profile",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Profile/Enums/Diet.php:5",
   "admin/features/settings/section-content.tsx:60",
   "admin/features/messages/message-composer.tsx:46"
  ],
  "figma": [
   {
    "label": "Admin / 09d Settings — Profile fields",
    "node": "4132:28448"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "The app's diet picker would read options from a lookups endpoint instead of the fixed four values.",
  "needed": "A Diet option list staff can edit (the design shows Vegetarian, Vegan, Non-vegetarian, Halal, No preference) like the other lookups, and Messages filtering that reads it. SRS FR-ADM-07 asks for admin-managed option lists, and AP-07 names diet as a targeting field.",
  "note": "",
  "now": "Income brackets, allergies, brands and child age groups are editable in Settings › Profile fields, but diet is a fixed code list (non-vegetarian, vegetarian, vegan, pescatarian) in the API. The Messages segment filter repeats the same four in the portal code.",
  "order": 39.1,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-07"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Profile fields: let staff edit the diet options",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "profile-diet-options-list"
 },
 {
  "api": "GET/PUT /v1/admin/notification-templates",
  "area": "Notifications",
  "effort": "S",
  "evidence": [
   "admin/features/settings/notification-templates.tsx:60",
   "api/app/Modules/Notifications/Http/Controllers/Admin/NotificationTemplateAdminController.php:27"
  ],
  "extra_reason": "No admin on/off switch for templates is stated (FR-ADM-07, FR-NOT-04); DR-11 has an is_active column only.",
  "figma": [
   {
    "label": "Admin / 09e Settings — Notifications",
    "node": "4132:28609"
   }
  ],
  "finding": "missing",
  "images": [],
  "layers": [
   "figma-admin",
   "api-admin"
  ],
  "mobile_impact": "Notices switched off would stop reaching the app (push and activity centre).",
  "needed": "The design gives each template an ACTIVE switch (greyed out for mandatory notices like 'Warning or penalty issued'). SRS asks for editable templates and mother-side preferences (FR-NOT-04), not an admin kill switch, so confirm with the client before building.",
  "note": "",
  "now": "Templates can be edited and reset; there is no ACTIVE switch, and the API template list has no enabled flag.",
  "order": 39.2,
  "owner": "",
  "page": "Settings",
  "phase": "P1",
  "req_ids": [
   "FR-ADM-07"
  ],
  "srs": "",
  "srs_priority": "",
  "status": "decision",
  "tags": [
   "extra-work"
  ],
  "title": "Notification templates: switch a notice type on or off",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "notification-template-on-off"
 },
 {
  "api": "GET /admin/audit-logs (connected)",
  "area": "Audit log",
  "effort": "M",
  "evidence": [
   "admin/app/(admin)/audit-log/page.tsx:15",
   "api/app/Modules/Admin/Http/Controllers/AuditLogController.php:25",
   "api/app/Modules/Admin/Http/Controllers/AuditLogController.php:31-37",
   "admin/app/(admin)/audit-log/page.tsx:14-35",
   "admin/features/admin-api/components/api-tools-drawer.tsx:27-37"
  ],
  "figma": [
   {
    "label": "Admin / 10 Audit Log",
    "node": "4132:26587"
   },
   {
    "label": "Admin / 10a Audit Log — Entry detail (overlay)",
    "node": "4132:28966"
   }
  ],
  "finding": "missing",
  "group": "portal",
  "images": [
   {
    "caption": "Audit log placeholder",
    "kind": "portal",
    "src": "img/portal-audit-log.jpg"
   },
   {
    "caption": "Audit records drawer",
    "kind": "portal",
    "src": "img/portal-audit-drawer.jpg"
   },
   {
    "caption": "10 Audit Log",
    "kind": "figma",
    "src": "img/figma-audit-log.png"
   },
   {
    "caption": "10a Entry detail",
    "kind": "figma",
    "src": "img/figma-audit-detail.png"
   }
  ],
  "layers": [
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "A proper Audit log page with readable times, actor names and the entry-detail overlay.",
  "note": "",
  "now": "The page is a \"Phase 2\" placeholder. An \"Audit records\" drawer lists entries with action, actor ID and date filters, raw timestamps and no detail view.",
  "order": 40,
  "owner": "",
  "page": "Audit Log",
  "phase": "P1",
  "priority": "Medium",
  "req_ids": [
   "FR-ADM-09"
  ],
  "srs": "FR-ADM-09",
  "srs_priority": "M",
  "status": "todo",
  "title": "Audit log page and entry detail",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "audit-log-page"
 },
 {
  "api": "None (storage rule)",
  "area": "Audit",
  "effort": "S",
  "evidence": [
   "api/app/Support/Audit/AuditLog.php:12",
   "api/database/migrations/2026_10_19_100400_create_audit_logs_table.php:11",
   "api/app/Console/Commands/ArchiveAuditLogs.php:37"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Make audit rows append-only: block update/delete in the model (allow only the retention archive) and add a database trigger or revoke UPDATE/DELETE for the app's database user.",
  "note": "",
  "now": "Sensitive admin actions are logged, but the AuditLog model and table accept updates and deletes like any other table; only the monthly archive job deletes rows today.",
  "order": 41,
  "owner": "",
  "page": "Audit Log",
  "phase": "P1",
  "req_ids": [
   "DR-12",
   "SEC-08"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Stop the app from editing or deleting audit log rows",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "audit-log-tamper-protection"
 },
 {
  "api": "Missing: admin legal-document and consent-record endpoints",
  "area": "Terms & Consent",
  "effort": "L",
  "evidence": [
   "api/routes/api.php:117",
   "api/database/seeders/LegalDocumentSeeder.php:9-31",
   "api/app/Modules/Legal/Actions/NotifyLegalUpdate.php:18-44",
   "admin/app/(admin)/terms-consent/page.tsx:13-33",
   "admin/app/(admin)/terms-consent/page.tsx:14",
   "api/routes/api.php:143"
  ],
  "figma": [
   {
    "label": "Admin / 11 Terms & Consent — Documents",
    "node": "4132:26631"
   },
   {
    "label": "Admin / 11a Terms & Consent — New version",
    "node": "4132:29133"
   },
   {
    "label": "Admin / 11b Terms & Consent — Consent records",
    "node": "4132:29013"
   }
  ],
  "finding": "missing",
  "group": "api",
  "images": [
   {
    "caption": "Terms & Consent placeholder",
    "kind": "portal",
    "src": "img/portal-terms.jpg"
   },
   {
    "caption": "11 Documents",
    "kind": "figma",
    "src": "img/figma-terms-documents.png"
   },
   {
    "caption": "11a New version",
    "kind": "figma",
    "src": "img/figma-terms-new-version.png"
   },
   {
    "caption": "11b Consent records",
    "kind": "figma",
    "src": "img/figma-terms-consents.png"
   }
  ],
  "layers": [
   "srs-api",
   "srs-admin",
   "api-admin"
  ],
  "mobile_impact": "New versions trigger re-accept in the app and emails.",
  "needed": "API: list documents, publish a new version (ask mothers to accept again, \"also email all mothers\"), consent records. Portal: the three Figma screens.",
  "note": "API #70 merged into dev 2026-12-03; Admin #35 in review. Tested locally.",
  "now": "The page is a \"Phase 2\" placeholder. The API has no admin endpoints for legal documents.",
  "order": 42,
  "owner": "",
  "page": "Terms & Consent",
  "phase": "P1*",
  "priority": "High",
  "req_ids": [
   "FR-PRV-03",
   "FR-PRV-01",
   "FR-ACC-07"
  ],
  "srs": "FR-PRV-01…03 · 6 Nov meeting (notify in-app and by email)",
  "srs_priority": "M",
  "status": "todo",
  "title": "Terms & Consent admin",
  "updatedAt": "2026-12-03T13:30:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "terms-consent"
 },
 {
  "api": "GET /v1/app/me/consents (legal documents)",
  "area": "Legal",
  "effort": "S",
  "evidence": [
   "api/database/seeders/LegalDocumentSeeder.php:9",
   "api/database/seeders/LegalDocumentSeeder.php:27"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Get the legal-reviewed Terms from the client including the bullying/harassment/abuse clause and publish them (seed or the Terms & Consent admin once built).",
  "note": "",
  "now": "Terms of Service are seeded as 'placeholder text pending legal review'.",
  "order": 43,
  "owner": "",
  "page": "Terms & Consent",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-10"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "decision",
  "title": "Terms text must ban bullying and harassment",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "terms-ban-bullying"
 },
 {
  "api": "POST /admin/auth/logout-all",
  "area": "Account",
  "evidence": [],
  "figma": [],
  "group": "portal",
  "images": [],
  "layers": [
   "api-admin"
  ],
  "mobile_impact": "",
  "needed": "A 'Sign out of all devices' action in Your account (FR-REG-09).",
  "noImageReason": "No screen in the portal yet.",
  "note": "Trimmed to SRS v2.1 on 03/12/2026. Not in the SRS (not planned): browser notification opt-in for staff.",
  "now": "Staff can't sign themselves out everywhere, and the portal doesn't register the browser for staff push notices.",
  "order": 44,
  "owner": "",
  "page": "Your account",
  "priority": "Low",
  "req_ids": [
   "FR-REG-09"
  ],
  "srs": "FR-ADM-01 (security)",
  "status": "todo",
  "title": "Staff: sign out of all devices",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "staff-small"
 },
 {
  "api": "Missing: POST /admin/auth/forgot-password · POST /admin/auth/reset-password",
  "area": "Sign-in",
  "effort": "M",
  "evidence": [
   "api/routes/api.php:254",
   "admin/app/(auth)/forgot-password/page.tsx:1",
   "api/routes/api.php:255-258",
   "admin/features/auth/server/handlers.ts:45-46"
  ],
  "figma": [
   {
    "label": "Admin / Auth 04 Forgot Password",
    "node": "4132:32145"
   },
   {
    "label": "Admin / Auth 06 Set New Password",
    "node": "4132:32183"
   }
  ],
  "finding": "missing",
  "group": "api",
  "images": [
   {
    "caption": "\"Email delivery is not connected\"",
    "kind": "portal",
    "src": "img/portal-forgot-password.jpg"
   },
   {
    "caption": "Auth 04 Forgot password",
    "kind": "figma",
    "src": "img/figma-forgot-password.png"
   }
  ],
  "layers": [
   "api-admin",
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "API: request reset (email link) and set new password. Portal: connect Forgot password, Set new password, Password updated and Link expired screens.",
  "note": "",
  "now": "\"Forgot password\" shows \"Check your email\", but says \"Development preview, email delivery is not connected\". The API has no reset endpoint, so no email is sent.",
  "order": 45,
  "owner": "",
  "page": "Sign-in",
  "phase": "P1",
  "priority": "High",
  "req_ids": [
   "FR-ADM-01"
  ],
  "srs": "FR-ADM-01 (admin password reset is by email)",
  "srs_priority": "M",
  "status": "todo",
  "title": "Admin forgot / reset password by email",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin",
   "api"
  ],
  "id": "admin-password-reset"
 },
 {
  "api": "To check: lockout error from POST /admin/auth/login",
  "area": "Sign-in",
  "effort": "S",
  "evidence": [
   "admin/app/(auth)/sign-in/page.tsx:1"
  ],
  "extra_reason": "SEC-05 asks only for brute-force protection in the API; the locked and expired screens come from the design.",
  "figma": [
   {
    "label": "Admin / Auth 09 Account Locked",
    "node": "4132:32246"
   },
   {
    "label": "Admin / Auth 10 Session Expired",
    "node": "4132:32266"
   }
  ],
  "finding": "missing",
  "group": "api",
  "images": [],
  "layers": [
   "figma-admin"
  ],
  "mobile_impact": "",
  "needed": "Confirm the API behaviour (lockout rule, error code), then build both screens.",
  "noImageReason": "No portal screen yet. Open the Figma links for the designs.",
  "note": "",
  "now": "Not built in the portal. Not yet checked whether the API locks an account after repeated failed sign-ins.",
  "order": 46,
  "owner": "",
  "page": "Sign-in",
  "phase": "P1",
  "priority": "Low",
  "req_ids": [],
  "srs": "FR-ADM-01 · SEC",
  "srs_priority": "S",
  "status": "todo",
  "tags": [
   "extra-work"
  ],
  "title": "Account locked and session expired screens",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "account-locked-session-expired"
 },
 {
  "api": "None",
  "area": "Security",
  "effort": "S",
  "evidence": [
   "admin/next.config.ts:3",
   "admin/amplify.yml:15"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Set Content-Security-Policy, frame blocking, HSTS, nosniff and Referrer-Policy on every portal page (next.config headers() or Amplify custom headers).",
  "note": "",
  "now": "The API sends secure headers, but the admin portal sets none in code (no CSP, frame blocking or HSTS in next.config.ts or amplify.yml); they may exist in the Amplify console, which this audit cannot see.",
  "order": 47,
  "owner": "",
  "page": "Sign-in",
  "phase": "P1",
  "req_ids": [
   "SEC-10"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Add security headers to the admin portal",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "admin"
  ],
  "id": "admin-portal-security-headers"
 },
 {
  "api": "GET /v1/app/learn, /v1/app/me/saved-posts, /v1/app/members, /v1/app/members/{id}/followers|following; admin GET /v1/admin/members, /verifications, /penalties",
  "area": "API conventions",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Content/Http/Controllers/LearnController.php:36",
   "api/app/Modules/Forum/Http/Controllers/PostController.php:235",
   "api/app/Modules/Forum/Http/Controllers/CommunityMemberController.php:50",
   "api/app/Modules/Forum/Http/Controllers/CommunityMemberController.php:179",
   "api/app/Modules/Admin/Http/Controllers/MemberController.php:84",
   "api/app/Modules/Verification/Http/Controllers/Admin/VerificationAdminController.php:48"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "GET /v1/app/learn, /v1/app/me/saved-posts, /v1/app/members (search), /v1/app/members/{id}/followers and /following would move from ?page= to a cursor; add the cursor alongside page first so old builds keep working",
  "needed": "Move the mobile-app lists to cursor pagination (keep page numbers on admin tables only if the client agrees numbered tables are fine).",
  "note": "",
  "now": "Forum posts, comments, inbox, quizzes, articles, inquiries, audit log and feedback use cursors; Learn, saved posts, member search/followers/following and the admin members, verifications, penalties, content items and brand suggestions lists use page numbers.",
  "order": 48,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "API-03"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Use cursor pagination on the lists that still use page numbers",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "cursor-pagination-remaining-lists"
 },
 {
  "api": "POST /v1/app/me/account/delete",
  "area": "Account",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Profile/Http/Controllers/AccountDeletionController.php:70-74"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "POST /v1/app/me/account/delete would accept a missing reason (skip survey).",
  "needed": "Make reason nullable and only store a survey row when one is given.",
  "note": "",
  "now": "The delete call requires a reason; a mother cannot skip the survey.",
  "order": 49,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-ACC-05"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Make the exit survey optional when deleting an account",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "exit-survey-optional"
 },
 {
  "api": "Missing: POST /v1/app/me/data-export",
  "area": "Account",
  "effort": "M",
  "evidence": [
   "api/routes/api.php:214-221",
   "api/app/Modules/Profile/Http/Controllers/MeController.php:28"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "New endpoint for the profile menu item 'Request my data' (e.g. POST /v1/app/me/data-export) and its result (email or download).",
  "needed": "An authenticated request that gathers her account, profile, family, pregnancy, consents, posts/comments and verification status, rate-limited, delivered by email or a short-lived download, and audited.",
  "note": "",
  "now": "No endpoint, job or email exists for a mother to get a copy of the data stored about her.",
  "order": 50,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-ACC-08",
   "FR-ACC-01"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Let a mother request a copy of her personal data",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "personal-data-copy-request"
 },
 {
  "api": "POST /v1/app/me/account/delete (internal behaviour only)",
  "area": "Account deletion",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Profile/Actions/AnonymizeUser.php:92",
   "api/app/Modules/Profile/Actions/AnonymizeUser.php:103",
   "api/database/migrations/2026_10_19_100400_create_audit_logs_table.php:16",
   "api/database/migrations/2026_10_19_100300_create_legal_tables.php:32",
   "api/app/Console/Commands/CleanupUploads.php:22"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "On deletion, hash or blank IP/user-agent in audit_logs and user_consents for that member (SRS 6.15: keep with identifiers hashed), and delete the storage files of her pending uploads before removing the rows.",
  "note": "",
  "now": "Anonymisation clears profile, NIC, documents, follows and inquiries, but keeps the member's IP address and browser string in audit log and consent rows, and deletes upload rows without deleting their files, so files of not-yet-attached uploads are never cleaned up.",
  "order": 51,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "SEC-09"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Account deletion: clear IP addresses and leftover upload files",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "deletion-clear-ips-and-upload-files"
 },
 {
  "api": "None",
  "area": "Background jobs",
  "effort": "M",
  "evidence": [
   "api/config/horizon.php:211",
   "api/config/horizon.php:101",
   "api/app/Modules/Notifications/Jobs/SendAnnouncement.php:19",
   "api/app/Modules/Verification/Jobs/EncryptVerificationDocument.php:23"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Give queued jobs and notifications sensible tries/backoff, and send an alert (email or chat) on job failure and on long queue waits.",
  "note": "",
  "now": "Horizon runs every queue with tries=1, so notification, points and announcement jobs are not retried; only the document-encryption job retries. Failures reach Sentry if a DSN is set, but there is no alert for failed jobs or queue backlog (Horizon long-wait events are not routed). Queue work is on hold until the AWS move.",
  "order": 52,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "NFR-08",
   "NFR-14"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Retry background jobs and alert the team when they fail",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "job-retries-and-failure-alerts"
 },
 {
  "api": "PUT /v1/app/me/consents/{type}; POST /v1/app/auth/register/complete",
  "area": "Consent",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Legal/Actions/RecordConsent.php:16-23",
   "api/database/migrations/2026_10_19_100300_create_legal_tables.php:26-38"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Store a channel/context value with each consent row and set it from each place that records consent.",
  "note": "",
  "now": "Consent rows store user, document, accepted, IP, user agent and time, but nothing says where it was given (sign-up, settings, re-accept prompt, verification screen).",
  "order": 53,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-PRV-01"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Record the channel each consent was given through",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "consent-channel-recorded"
 },
 {
  "api": "PUT /v1/app/me/pregnancy; POST /v1/app/me/pregnancy/end",
  "area": "Consent",
  "effort": "S",
  "evidence": [
   "api/app/Http/Middleware/EnsureCurrentConsents.php:129-156",
   "api/app/Modules/Auth/Http/Requests/SignupCompleteRequest.php:263",
   "api/routes/api.php:153-155",
   "api/app/Modules/Media/Http/Controllers/UploadController.php:37"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "PUT /v1/app/me/pregnancy and POST /me/pregnancy/end would return 403 consent_pending (documents: pregnancyTracking) until accepted.",
  "needed": "Check the current pregnancy tracking consent on pregnancy (and later health log) writes, and stop that processing when it is withdrawn.",
  "note": "",
  "now": "The pregnancy tracking consent is only checked at one-go sign-up. Pregnancy routes check only the sensitive-data consent, so a mother who skipped the family step, or withdrew the consent, can still save pregnancy data.",
  "order": 54,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-PRV-02",
   "FR-PRV-05"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Require and honour the pregnancy tracking consent after sign-up",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "pregnancy-consent-enforced"
 },
 {
  "api": "GET /v1/app/learn/{contentItem}, GET /v1/app/home/content/{contentItem}",
  "area": "Content",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Content/Http/Controllers/LearnController.php:59-73",
   "api/app/Modules/Content/Http/Controllers/ArticleController.php:73-74",
   "api/app/Modules/Home/Services/HomeFeed.php:220-240"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "GET /v1/app/learn/{contentItem} (and /home/content/{id}) gain a 'disclaimer' field.",
  "needed": "Return content.articles_disclaimer with each Learn item (at least tips and articles) and with Home content opens.",
  "note": "",
  "now": "The articles disclaimer setting is returned only by the older /app/articles/{slug} endpoint. Learn content items (including type 'tip') return no disclaimer.",
  "order": 55,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-CNT-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Show the clinician disclaimer on Learn tips and articles",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "learn-tips-disclaimer"
 },
 {
  "api": "None",
  "area": "Engineering",
  "effort": "M",
  "evidence": [
   "api/.github/workflows/ci.yml:38",
   "api/docker-compose.yml",
   "admin/.github/workflows/ci.yml:54"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api",
   "srs-admin"
  ],
  "mobile_impact": "",
  "needed": "Turn on coverage reporting in CI with the 70% business-logic target, and describe the AWS hosting as code when the move happens.",
  "note": "",
  "now": "Both repos run tests, lint and type/static checks in CI, but coverage is never measured (target 70% on business logic) and hosting is set up by hand (only a local docker-compose).",
  "order": 56,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "NFR-12"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Measure test coverage and add infrastructure as code",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api",
   "admin"
  ],
  "id": "coverage-and-infrastructure-as-code"
 },
 {
  "api": "Missing: GET /v1/app/leaderboard",
  "area": "Gamification",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Gamification/Http/Controllers/PointsController.php:17",
   "api/docs/PROGRESS.md:442"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "New app endpoint for the leaderboard screen.",
  "needed": "Confirm scope with the client (all-time vs monthly, top N, usernames only, opt-out), then add a leaderboard endpoint.",
  "note": "",
  "now": "GET /me/points shows points, level, next level and recent activity. No leaderboard endpoint.",
  "order": 57,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-GAM-04"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "decision",
  "title": "Points leaderboard",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "points-leaderboard"
 },
 {
  "api": "All /v1/app error responses, OTP SMS",
  "area": "Localisation",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Auth/Services/OtpService.php:63",
   "api/app/Http/Middleware/EnsureSupportedAppVersion.php:22",
   "api/bootstrap/app.php:75"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "Only if the app shows API error messages; error codes stay the same",
  "needed": "Put member-facing strings (errors, SMS, emails) in language files so Sinhala and Tamil can be added later.",
  "note": "",
  "now": "Notification texts come from keyed templates, but error messages, the OTP SMS and email bodies are hard-coded English in PHP; there are no language files.",
  "order": 58,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "NFR-16"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Move member-facing API text into language files",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "api-text-language-files"
 },
 {
  "api": "POST /v1/app/uploads, GET /v1/app/posts",
  "area": "Media",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Media/Services/UploadService.php:99",
   "api/composer.json:8"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "Either the app compresses photos before POST /v1/app/uploads, or post/media responses gain resized image URLs",
  "needed": "Agree whether the app compresses before upload or the API creates resized versions (thumbnails) for feeds, then build that side.",
  "note": "",
  "now": "Photos up to the size limit are stored and served at full size; the API makes no smaller versions.",
  "order": 59,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "NFR-10"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "decision",
  "title": "Decide who resizes and compresses photos for low bandwidth",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "image-resize-low-bandwidth"
 },
 {
  "api": "POST /v1/app/uploads, POST /v1/app/auth/register/uploads, POST /v1/admin/content-media/uploads",
  "area": "Media",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Media/Services/UploadService.php:139",
   "api/app/Modules/Media/Services/UploadService.php:153",
   "api/app/Modules/Media/Http/Controllers/UploadController.php:33"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Scan each upload (NIC, proofs, post media, content media, bug-report screenshots) before it is attached, and reject or quarantine infected files.",
  "note": "",
  "now": "Files go straight to storage by presigned URL; the API checks the real size and file signature when the upload is claimed, but nothing scans content for malware.",
  "order": 60,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "SEC-10"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Scan uploaded files for malware",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "upload-malware-scanning"
 },
 {
  "api": "POST /v1/app/me/penalties/{penalty}/appeal · POST /v1/auth/login (account_suspended / account_banned)",
  "area": "Moderation",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Moderation/Http/Controllers/PenaltyController.php:16",
   "api/app/Modules/Moderation/Notifications/PenaltyApplied.php:35",
   "api/app/Modules/Moderation/Notifications/ContentRemoved.php:34",
   "api/app/Modules/Moderation/Actions/ModerateContent.php:92"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "Penalty/removal notification text and the sign-in error for suspended/banned accounts may gain an appeal link or contact.",
  "needed": "Decide the appeal route for suspended/banned members (e.g. a support email or a public appeal form) and add it to their notice and sign-in error; pass the moderator's reason into the content-removed notice.",
  "note": "SRS check 2026-12-04: still open. Admin appeal review works (FR-ENF-07 staff side), but a suspended mother still can't sign in to appeal, and #75 now issues 7-day suspensions from the moderation panel, so this happens more often. Depends on the client's appeal rules (OI-15).",
  "now": "Suspended and banned mothers cannot sign in, so the in-app appeal is unreachable and their notice gives no appeal route ('appeals through support'). The 'content removed' notice gives no reason.",
  "order": 61,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-ENF-07"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "decision",
  "title": "Appeal route for suspended or banned mothers, reason on removals",
  "updatedAt": "2026-12-04T12:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "penalty-notice-appeal-route"
 },
 {
  "api": "None",
  "area": "Observability",
  "effort": "S",
  "evidence": [
   "api/.env.example:63",
   "api/config/logging.php:112"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Use a JSON log formatter on the production channel, including the request ID, so logs can be searched and alerted on.",
  "note": "",
  "now": "Logs go to a plain-text single file by default (LOG_STACK=single, no JSON formatter); request IDs exist.",
  "order": 62,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "NFR-14"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Write logs as structured JSON",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "structured-json-logs"
 },
 {
  "api": "new: GET/POST/DELETE /v1/app/me/pregnancy/milestones",
  "area": "Pregnancy tracker",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Tracker/Models/Pregnancy.php:176-195",
   "api/app/Modules/Tracker/Http/Controllers/PregnancyController.php:29-34",
   "api/docs/PROGRESS.md:436"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "New /v1/app/me/pregnancy/milestones endpoints (list/create/delete).",
  "needed": "Store dated milestones per pregnancy (private to her) with CRUD endpoints. Ask the client what a 'milestone' is (free text vs a fixed list).",
  "note": "",
  "now": "The tracker returns a countdown (progress.daysUntilDue) but there is nothing to log milestones.",
  "order": 63,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-PRG-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Let mothers log due-date milestones in the pregnancy tracker",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "pregnancy-milestone-logging"
 },
 {
  "api": "new: GET/POST/PATCH/DELETE /v1/app/me/pregnancy/logs",
  "area": "Pregnancy tracker",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Tracker/Http/Controllers/PregnancyController.php:26-118",
   "api/docs/PROGRESS.md:416",
   "api/docs/PROGRESS.md:436"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "New /v1/app/me/pregnancy/logs endpoints; needs the separate health-tracking consent from FR-PRV-02 before use.",
  "needed": "Dated symptom and note entries per user, encrypted at rest, only visible to her, blocked unless she has given the health-tracking consent (FR-PRV-02, privacy pack). Share the symptom list design with period symptoms (FR-PER-08).",
  "note": "",
  "now": "No model, table or endpoint for symptoms or health notes.",
  "order": 64,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-PRG-05"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Private symptom and health-note logs in the pregnancy tracker",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "pregnancy-symptom-health-logs"
 },
 {
  "api": "POST/PUT /v1/app/me/children",
  "area": "Profile",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Family/Http/Requests/ChildRequest.php:14",
   "api/app/Modules/Family/Actions/SaveChild.php:137",
   "api/app/Modules/Family/Models/Child.php:56",
   "api/docs/security.md:47"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "If removed: the nickname field on /v1/app/me/children goes away.",
  "needed": "Ask the client whether a private nickname is allowed. If not, remove the field and clear stored values.",
  "note": "",
  "now": "Children have an optional private, encrypted nickname that the mother can set and see.",
  "order": 65,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-PRO-02"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "decision",
  "title": "Child nickname is collected, SRS says no child names",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "child-nickname-vs-no-names"
 },
 {
  "api": "GET /v1/app/lookups/cities",
  "area": "Profile",
  "effort": "S",
  "evidence": [
   "api/database/seeders/LocationSeeder.php:16",
   "api/app/Modules/Profile/Models/MotherProfile.php:149"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "City search (/v1/app/lookups/cities) returns new area entries.",
  "needed": "Add the areas inside Colombo (e.g. Colombo 1-15 or named areas) to the city list so brand area reports can be granular.",
  "note": "",
  "now": "Mothers pick a district and city; Colombo district has 'Colombo' as one city with no sub-areas. Postal code is encrypted, so it cannot drive area reports.",
  "order": 66,
  "owner": "",
  "page": "API only",
  "phase": "P1*",
  "req_ids": [
   "FR-PRO-07"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Add areas inside Colombo to the location list",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "colombo-areas-in-city-list"
 },
 {
  "api": "POST /v1/app/auth/register/start, /register/complete, /register",
  "area": "Registration",
  "effort": "S",
  "evidence": [
   "api/app/Http/Middleware/GeoFence.php:10-31",
   "api/config/momiq.php:70-76"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Log or flag blocked and missing-country sign-up attempts (audit/log for admins), and decide on VPN/proxy detection; confirm the edge sets the country header on the host.",
  "note": "",
  "now": "Sign-up needs a +94 number and the CF-IPCountry header must be LK; requests without the header pass (strict off), VPNs are not detected, and blocked attempts are not logged anywhere.",
  "order": 67,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-REG-04"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Flag VPN and foreign sign-up attempts",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "signup-geo-flagging"
 },
 {
  "api": "None (data only)",
  "area": "Roles and access",
  "effort": "S",
  "evidence": [
   "api/database/migrations/2026_10_26_100000_add_role_metadata.php:13",
   "api/database/migrations/2026_11_11_100000_create_content_items_table.php:12",
   "api/database/migrations/2026_11_01_100000_create_questionnaire_tables.php:22",
   "api/docs/PROGRESS.md:483"
  ],
  "figma": [],
  "finding": "partial",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Create the organisations table (empty in Phase 1) with parent/hierarchy support and link the existing sponsor/owner organisation ids to it, or agree with the client that it waits for Phase 2.",
  "note": "",
  "now": "Roles and permissions are stored as data and custom roles can be added, but there is no organisations / company hierarchy table; content items and quizzes carry an organisation id with no table behind it.",
  "order": 68,
  "owner": "",
  "page": "API only",
  "phase": "P1*",
  "req_ids": [
   "DR-03"
  ],
  "srs": "",
  "srs_priority": "S",
  "status": "todo",
  "title": "Add the empty organisations table for future brand accounts",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "organisations-table-groundwork"
 },
 {
  "api": "GET /v1/app/learn",
  "area": "Search",
  "effort": "S",
  "evidence": [
   "api/app/Modules/Content/Http/Controllers/LearnController.php:25",
   "api/app/Modules/Content/Http/Controllers/ArticleController.php:35"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "App content search should call GET /v1/app/learn?q= instead of the legacy /articles?q=.",
  "needed": "Add `q` (title, summary, body; locked bodies excluded per FR-SRCH-02) to GET /learn.",
  "note": "",
  "now": "Keyword search exists on posts (title/body, tag) and on the older articles. Specialist Content items (/learn), the only content model since the 30 Nov decision, cannot be searched.",
  "order": 69,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "FR-SRCH-01"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Keyword search for Specialist Content",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "search-specialist-content"
 },
 {
  "api": "None",
  "area": "Security",
  "effort": "M",
  "evidence": [
   "api/app/Support/Security/PiiEncrypter.php:49",
   "api/app/Modules/Profile/Models/MotherProfile.php:77",
   "api/app/Modules/Verification/Models/VerificationRequest.php:48"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "",
  "needed": "Confirm with the client whether environment-held keys are acceptable; if not, load the keyring from AWS KMS / Secrets Manager (envelope encryption) as part of the AWS move. Bank details are Phase 2.",
  "note": "",
  "now": "NIC, names, addresses and child data are encrypted per field with a versioned keyring, but the keys are read from the PII_KEYS environment variable.",
  "order": 70,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "req_ids": [
   "SEC-02"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "decision",
  "title": "Hold the personal-data encryption keys in a managed key service",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "pii-keys-managed-key-service"
 },
 {
  "api": "POST /v1/app/me/verification",
  "area": "Verification",
  "effort": "M",
  "evidence": [
   "api/app/Modules/Verification/Actions/SubmitVerification.php:67",
   "api/app/Modules/Verification/Actions/SubmitVerification.php:83"
  ],
  "figma": [],
  "finding": "missing",
  "images": [],
  "layers": [
   "srs-api"
  ],
  "mobile_impact": "POST /v1/app/me/verification would accept extra proofs for verified mothers instead of 409 already_verified.",
  "needed": "Accept birth certificate, vaccination card or pregnancy proof at any time after registration (e.g. for a new child), without undoing her verified status.",
  "note": "",
  "now": "Uploads are refused with 409 once she is verified (already_verified) or while a review is open (verification_pending).",
  "order": 71,
  "owner": "",
  "page": "API only",
  "phase": "P1",
  "removed_in_v3": "Partly removed in v3: child and pregnancy proofs no longer unlock features",
  "req_ids": [
   "FR-VER-02"
  ],
  "srs": "",
  "srs_priority": "M",
  "status": "todo",
  "title": "Let mothers add documents after approval or while in review",
  "updatedAt": "2026-12-03T00:00:00Z",
  "work_on": [
   "api"
  ],
  "id": "proofs-after-verification"
 }
];
