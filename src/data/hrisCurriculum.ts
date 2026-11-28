export interface AcceptanceCriterion {
  id: string;
  scenario: string;
  given: string;
  when: string;
  then: string;
}

export interface InterviewQA {
  id: string;
  question: string;
  focusArea: string;
  answer: string;
}

export interface ProductRequirementSpec {
  objective: string;
  functionalRules: string[];
  dataAndSecurity: string[];
  edgeCases: string[];
}

export interface UserStorySpec {
  storyId: string;
  title: string;
  asA: string;
  iWantTo: string;
  soThat: string;
  acceptanceCriteria: AcceptanceCriterion[];
}

export interface HrisModuleTopic {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  estimatedMinutes: number;
  summary: string;
  keyTakeaways: string[];
  simpleExplanation: {
    overview: string;
    coreConcepts: { term: string; detail: string }[];
  };
  businessExample: {
    companyContext: string;
    challenge: string;
    hrisSolution: string;
    measurableOutcome: string;
  };
  productRequirement: ProductRequirementSpec;
  userStory: UserStorySpec;
  interviewQA: InterviewQA[];
}

export const HRIS_CURRICULUM: HrisModuleTopic[] = [
  {
    id: 'employee-profiles',
    number: '01',
    title: 'Employee Profiles',
    shortTitle: 'Employee Profiles',
    category: 'Core HR Foundation',
    estimatedMinutes: 10,
    summary:
      'The canonical digital identity of every worker in the company—connecting personal details, job attributes, reporting lines, and historical changes over time.',
    keyTakeaways: [
      'Separate immutable Worker ID from mutable Job/Position records.',
      'Use Effective Dating (start/end dates) rather than overwriting values.',
      'Enforce Field-Level RBAC so managers see job data without seeing SSNs or medical leaves.'
    ],
    simpleExplanation: {
      overview:
        'An Employee Profile is the single source of truth for who works at the company, what they do, where they sit in the org chart, and who they report to. From a Product Owner perspective, it is NOT a flat spreadsheet row—it is a relational, time-aware record. Personal identity stays constant while job titles, departments, managers, and work locations change over time.',
      coreConcepts: [
        {
          term: 'Personal & Contact Details',
          detail:
            'Legal name, preferred name, date of birth, national ID/SSN (masked), personal email, work email, home address (drives tax withholding), and emergency contacts.'
        },
        {
          term: 'Job Role & Organization Mapping',
          detail:
            'Job title, job level/band, department, cost center, legal entity, employment type (FTE, Contractor, Intern), and work location (Remote/Hybrid/On-site).'
        },
        {
          term: 'Reporting Manager & Org Hierarchy',
          detail:
            'Direct manager (approves time off and reviews) plus optional dotted-line/matrix manager. Drives approval routing across the entire HRIS.'
        },
        {
          term: 'Effective-Dated Employment History',
          detail:
            'Every promotion, transfer, or manager change creates a new dated row instead of overwriting history. This lets HR query "Who managed Sara on June 15 last year?"'
        }
      ]
    },
    businessExample: {
      companyContext: 'Northstar Logistics (1,800 employees across 4 countries)',
      challenge:
        'Sara moves from "Senior Analyst" in Finance (New York) to "Product Manager" in Operations (Austin) on October 1. Previously, HR overwrote her profile fields directly, which broke historical headcount reports and routed her September expense approvals to her new manager.',
      hrisSolution:
        'HR enters a future-dated Job Change effective October 1. Until September 30, payroll and approvals still use her Finance/NY record. On October 1 at 00:00 UTC, her Austin tax jurisdiction, new cost center, and Operations manager automatically activate.',
      measurableOutcome:
        'Zero payroll tax mismatches during interstate transfers and 100% accurate quarter-over-quarter department headcount audits.'
    },
    productRequirement: {
      objective:
        'Provide a unified, effective-dated Employee Profile service with field-level Role-Based Access Control (RBAC) and immutable audit logging.',
      functionalRules: [
        'Assign a permanent, globally unique employee_id upon hire that never changes even on rehire or name change.',
        'Support Effective Dating (effective_from, effective_to) on Job, Compensation, Department, Location, and Manager entities.',
        'Validate org hierarchy updates to prevent circular reporting loops (e.g., Manager A reporting to Direct Report B).',
        'Allow employees to self-edit non-regulated contact fields (preferred name, emergency contact, phone) while routing legal name or address changes to HR/Tax validation.'
      ],
      dataAndSecurity: [
        'Encrypt PII fields (SSN/National ID, DOB, Bank Account, Home Address) at rest using AES-256 and mask by default in UI (show last 4 digits only).',
        'Enforce Field-Level RBAC: Peers see work contact/title; Direct Managers see job history and compensation; HR Admins see full PII.',
        'Record every profile mutation in an append-only Audit Log (actor_id, timestamp, field_name, old_value, new_value, reason_code).'
      ],
      edgeCases: [
        'Manager termination: If a manager leaves or is deactivated, prompt HR to bulk-reassign their direct reports before finalizing termination.',
        'Preferred vs Legal Name: Display Preferred Name across UI, Slack, and Directory, while strictly sending Legal Name to Payroll and Tax filings.',
        'Future-dated edits: An employee viewing their profile before the effective date sees a "Scheduled Change" banner without prematurely altering current approvals.'
      ]
    },
    userStory: {
      storyId: 'HRIS-104',
      title: 'Effective-Dated Job & Manager Transfer',
      asA: 'HR Operations Specialist',
      iWantTo: 'schedule an employee’s department, location, and reporting manager change with a future effective date',
      soThat: 'downstream payroll taxes, cost centers, and approval workflows update automatically on the exact transition date without breaking historical reports.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Future-dated job change preservation',
          given: 'an active employee with a current job record effective 2025-01-01',
          when: 'the HR Specialist saves a department and manager change with effective_from = 2026-12-01 and reason = "Internal Transfer"',
          then: 'the system creates a new job history record starting 2026-12-01, sets effective_to = 2026-11-30 on the prior record, and keeps current approvals tied to the existing manager until 2026-12-01.'
        },
        {
          id: 'AC-2',
          scenario: 'Circular hierarchy prevention',
          given: 'Employee A reports to Manager B',
          when: 'an admin attempts to assign Employee A as Manager B’s direct manager',
          then: 'the system blocks the save action and displays an inline validation error: "Circular reporting relationship detected."'
        },
        {
          id: 'AC-3',
          scenario: 'PII field-level masking for managers',
          given: 'a Direct Manager viewing their report’s profile',
          when: 'the profile page loads',
          then: 'job title, department, work email, and start date are visible, while SSN/National ID and home address remain hidden or masked.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'ep-q1',
        question: 'Why should an HRIS use effective dating instead of simply updating employee fields in place?',
        focusArea: 'Data Modeling & Auditability',
        answer:
          'Because HR, Payroll, and Finance depend on point-in-time accuracy. If you overwrite a department or salary in place, you corrupt last quarter’s headcount report, break retroactive payroll adjustments, and fail compliance audits. Effective dating keeps an immutable timeline so you can query what was true on any past or future date.'
      },
      {
        id: 'ep-q2',
        question: 'How would you handle preferred name versus legal name in product requirements?',
        focusArea: 'Inclusion vs Compliance',
        answer:
          'I treat them as separate attributes with strict downstream routing rules. Preferred name is used in the company directory, org chart, and communication integrations (Slack/Teams), whereas legal name is strictly mapped to payroll, tax forms (W-2/P60), background checks, and benefits carriers.'
      },
      {
        id: 'ep-q3',
        question: 'What happens if a manager leaves the company suddenly—how should the HRIS behave?',
        focusArea: 'Edge Case Handling',
        answer:
          'You cannot leave employees orphaned without an approver, or leave requests and timesheets will stall. My requirement would enforce a mandatory "Reassign Direct Reports" step during manager offboarding—or automatically escalate pending approvals one level up to the skip-level manager until a replacement is assigned.'
      }
    ]
  },
  {
    id: 'employee-onboarding',
    number: '02',
    title: 'Employee Onboarding',
    shortTitle: 'Onboarding',
    category: 'Pre-Hire to Day 1',
    estimatedMinutes: 12,
    summary:
      'Converting a signed offer into a Day-1 ready employee through automated document collection, legal verification, IT account provisioning, and cross-team task orchestration.',
    keyTakeaways: [
      'Onboarding is a cross-functional state machine spanning HR, IT, Facilities, and the Hiring Manager.',
      'Separate Pre-boarding (before Day 1) from Day-1 Active status so hires are not paid prematurely.',
      'Automate IdP/SCIM account creation while gating sensitive access on verified legal identity.'
    ],
    simpleExplanation: {
      overview:
        'Employee Onboarding bridges Recruitment (ATS) and Core HR. The moment a candidate signs an offer letter, they are not yet an active employee—they are a "Pre-Hire". The onboarding module coordinates legal paperwork, background checks, tax/bank collection, laptop ordering, software provisioning, and manager checklists so the new hire is productive and legally compliant on Day 1.',
      coreConcepts: [
        {
          term: 'Offer Acceptance & ATS Handoff',
          detail:
            'Webhook or API sync transfers candidate name, offer salary, start date, role, and hiring manager from the ATS (e.g., Greenhouse) into HRIS as a Pending Hire.'
        },
        {
          term: 'Document Collection & E-Signature',
          detail:
            'Automated packets for NDA, Employee Handbook acknowledgment, Direct Deposit, and Tax forms (W-4) signed prior to start date.'
        },
        {
          term: 'Verification & Compliance Gates',
          detail:
            'Background check status and Work Authorization (e.g., I-9 Section 1 & 2 in US, Right-to-Work in UK) tracked with hard SLA deadlines.'
        },
        {
          term: 'IT Provisioning & Task Orchestration',
          detail:
            'Rule-based tasks triggered by role/location: create Google Workspace/Okta account via SCIM, order MacBook for Engineering, assign security training.'
        }
      ]
    },
    businessExample: {
      companyContext: 'PulseFin Tech (hiring 40 remote employees per month)',
      challenge:
        'HR used emails and spreadsheets to coordinate new hires. 30% of hires arrived on Monday without a laptop or email login, and twice HR missed legally mandated I-9 verification deadlines.',
      hrisSolution:
        'The PO launched an event-driven Onboarding Workflow Engine. Offer signature triggers a Pre-Hire record: T-14 days sends e-sign tax/bank forms; T-10 days triggers Okta/MDM laptop provisioning; T-3 days alerts HR if I-9 Section 1 is incomplete.',
      measurableOutcome:
        'Day-1 IT readiness improved from 70% to 99%, and HR saved 6 hours of manual coordination per hire.'
    },
    productRequirement: {
      objective:
        'Automate end-to-end onboarding task orchestration, legal document verification, and identity provisioning from Offer Signed through Day 30.',
      functionalRules: [
        'Create a worker record with status = "Pre-Hire" upon ATS offer acceptance; automatically flip status to "Active" at 00:01 on start_date in the employee’s local timezone.',
        'Generate dynamic onboarding checklists based on conditional rules (Department, Country, Employment Type, Remote vs On-site).',
        'Trigger IT provisioning webhook (SCIM / Okta / Entra ID) 7 business days before start_date, creating a suspended account that auto-activates on Day 1.',
        'Support "Start Date Pushed Back" and "Candidate No-Show / Rescinded Offer" actions that automatically reschedule task due dates or trigger de-provisioning.'
      ],
      dataAndSecurity: [
        'Store pre-hire tax IDs and bank routing numbers in encrypted vaults; validate routing/IBAN checksums at input.',
        'Provide temporary magic-link pre-boarding portal access (short-lived token + 2FA) before corporate SSO exists.',
        'Ensure I-9 / Right-to-Work documents are restricted strictly to certified HR Verifiers.'
      ],
      edgeCases: [
        'Offer rescinded before Day 1: Cancelling onboarding must immediately revoke scheduled Okta/email accounts and alert IT to cancel hardware shipment.',
        'Start date shifted forward/back: Shifting start_date recalculates all relative task due dates (e.g., T-5 days) without duplicating completed tasks.',
        'Background check pending on Day 1: Configurable compliance gate blocks corporate system activation or alerts HR Legal.'
      ]
    },
    userStory: {
      storyId: 'HRIS-208',
      title: 'Dynamic Role-Based Onboarding Task & Provisioning Trigger',
      asA: 'People Operations Manager',
      iWantTo: 'automatically generate conditional onboarding tasks and IT provisioning requests when an offer is signed',
      soThat: 'every new hire has verified compliance documents and active tools on Day 1 without manual spreadsheet chasing.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Conditional checklist generation on offer signed',
          given: 'an onboarding template with rules: Country = "US" requires I-9, and Department = "Engineering" requires GitHub + MacBook Pro',
          when: 'a US Engineering candidate signs their offer with start_date = 14 days from today',
          then: 'the system creates a Pre-Hire record, assigns I-9 Section 1 to the hire (due T-1), assigns hardware procurement to IT (due T-7), and sets all due dates relative to start_date.'
        },
        {
          id: 'AC-2',
          scenario: 'Start date modification recalculation',
          given: 'an active pre-hire onboarding workflow with 3 completed tasks and 5 pending tasks',
          when: 'HR updates start_date by +7 days',
          then: 'only the 5 pending tasks shift their due dates by +7 days, completed tasks remain locked as Completed, and IT receives a reschedule notification.'
        },
        {
          id: 'AC-3',
          scenario: 'Pre-hire rescind cleanup',
          given: 'a Pre-Hire with a staged Okta account and open IT laptop ticket',
          when: 'HR marks the onboarding status as "Offer Rescinded"',
          then: 'all pending onboarding tasks are cancelled and a high-priority de-provision webhook fires to IT within 60 seconds.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'ob-q1',
        question: 'What is the biggest edge case Product Owners miss in employee onboarding?',
        focusArea: 'Edge Cases & Lifecycle Reversal',
        answer:
          'The "No-Show" or "Rescinded Offer" flow. Teams build the happy path from offer to Day 1, but forget what happens if a candidate backs out 2 days before starting—after their corporate email, Slack, and laptop have already been provisioned. You must build an automated rollback/cancel flow.'
      },
      {
        id: 'ob-q2',
        question: 'How do you handle security when new hires need to upload sensitive documents before they have a company email?',
        focusArea: 'Security & UX',
        answer:
          'Through a scoped Pre-Boarding Portal using their personal email, a time-bound magic link, and OTP/MFA verification. They only see their onboarding checklist and document upload forms—never internal company directories or corporate SSO apps until Day 1.'
      },
      {
        id: 'ob-q3',
        question: 'Why shouldn’t IT create an active Okta account weeks before the employee’s start date?',
        focusArea: 'Identity & Access Governance',
        answer:
          'To uphold the principle of least privilege and license cost control. IT should provision the account in a "Staged" state ahead of time so email addresses and groups are reserved, then automatically activate it at 00:01 on their verified start date.'
      }
    ]
  },
  {
    id: 'employee-records',
    number: '03',
    title: 'Employee Records',
    shortTitle: 'Employee Records',
    category: 'Compliance & Operations',
    estimatedMinutes: 12,
    summary:
      'Managing structured operational databases—documents, attendance, leave balances, payroll inputs, and performance history—under strict retention and cutoff rules.',
    keyTakeaways: [
      'Employee Records combine static files (contracts) with transactional time-series data (punches, leave accruals, pay runs).',
      'Payroll Cutoff Locks prevent last-minute attendance or bank edits from corrupting active pay runs.',
      'Document folders require granular access partitions (General HR vs Confidential Medical/Legal) and GDPR retention rules.'
    ],
    simpleExplanation: {
      overview:
        'If Employee Profiles tell you "who the person is," Employee Records store "everything that happens during their employment." This includes signed contracts, visa expirations, daily clock-ins, PTO accruals, salary/bonus records, and annual performance ratings. As a PO, your core challenge is balancing self-service transparency with strict compliance, retention, and payroll-cutoff integrity.',
      coreConcepts: [
        {
          term: 'Document Management & Retention',
          detail:
            'Categorized digital filing cabinet (Offer Letters, Visas, Disciplinary Notices, Medical/FMLA) with expiration alerts and statutory retention policies.'
        },
        {
          term: 'Time & Attendance Tracking',
          detail:
            'Clock-in/out logs, shift schedules, break compliance, and overtime calculations (regular vs 1.5x vs 2.0x) feeding payroll.'
        },
        {
          term: 'Leave & Accrual Records',
          detail:
            'Rule-driven PTO, Sick, and Parental leave balances (accrual rates, carryover caps, negative balance rules, and public holiday calendars).'
        },
        {
          term: 'Payroll & Performance History',
          detail:
            'Base pay, variable bonuses, tax withholdings, bank details, plus historical performance ratings, goals, and PIP documentation.'
        }
      ]
    },
    businessExample: {
      companyContext: 'Harbor Retail Group (3,200 hourly store associates & corporate staff)',
      challenge:
        'Store managers approved retroactive timesheet edits on Thursday morning while Payroll was already finalizing Friday’s direct deposit batch—causing frequent off-cycle manual checks and compliance fines for missed meal breaks.',
      hrisSolution:
        'The PO implemented a "Payroll Cutoff Lock" state machine. Every bi-weekly pay period locks at Wednesday 17:00. Any edit submitted after cutoff is automatically tagged as a "Retroactive Adjustment" queued for the next pay run rather than mutating the locked batch.',
      measurableOutcome:
        'Off-cycle payroll correction checks dropped by 88% in two quarters.'
    },
    productRequirement: {
      objective:
        'Provide compliant document storage, configurable leave/attendance ledgers, and cutoff-protected payroll data feeds with full historical traceability.',
      functionalRules: [
        'Partition Employee Documents into distinct security buckets: Employee-Viewable, Manager-Viewable, HR-Only, and Restricted Medical/Legal.',
        'Support automated expiration reminders (90, 60, 30 days) for time-bound records such as Work Visas and Safety Certifications.',
        'Maintain a double-entry Leave Ledger (accrual credits, approved usage debits, carryover expiry) so current balance is always auditable.',
        'Enforce a Payroll Cutoff Freeze window: lock attendance, leave, and compensation edits for the active pay period once Payroll Admin clicks "Freeze & Calculate".'
      ],
      dataAndSecurity: [
        'Support configurable Data Retention & Purging schedules per document type and country (e.g., GDPR right-to-erasure exceptions for statutory tax/payroll retention).',
        'Prevent deletion of finalized payslips, signed contracts, or approved leave transactions; allow voiding/reversal entries only.',
        'Log every view and download of sensitive HR/Payroll/Medical documents for SOC2 audit compliance.'
      ],
      edgeCases: [
        'Retroactive leave submission: Employee submits sick leave for last week after payroll ran—system deducts leave balance and posts a paid/unpaid delta to the next pay cycle.',
        'Timezone-spanning shifts: Night shift starting 22:00 Tuesday and ending 06:00 Wednesday must allocate hours accurately against daily overtime thresholds.',
        'Concurrent leave overlap: Prevent approving a new PTO request for dates already covered by a company holiday or an existing approved leave.'
      ]
    },
    userStory: {
      storyId: 'HRIS-312',
      title: 'Payroll Cutoff Lock with Retroactive Time Adjustment Queue',
      asA: 'Payroll Administrator',
      iWantTo: 'lock approved timesheets and leave records for the current pay period when payroll processing begins',
      soThat: 'late manager edits never corrupt the in-flight bank disbursement file while still capturing adjustments for the next cycle.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Locking timesheets for active pay run',
          given: 'a bi-weekly pay period (Nov 1 – Nov 14) in "Open" status',
          when: 'the Payroll Admin clicks "Lock Pay Period"',
          then: 'the period status changes to "Locked", all approved timesheets become read-only for that period, and an audit timestamp is recorded.'
        },
        {
          id: 'AC-2',
          scenario: 'Post-cutoff adjustment routing',
          given: 'a Locked pay period (Nov 1 – Nov 14)',
          when: 'a Manager submits a +2 hour timesheet correction for Nov 12',
          then: 'the system blocks modification of the Nov 1–14 payroll snapshot, creates a "Retro Adjustment (+2.0 hrs)" entry linked to the Nov 15–28 pay period, and notifies the Manager.'
        },
        {
          id: 'AC-3',
          scenario: 'Duplicate leave overlap validation',
          given: 'an employee has approved PTO from Dec 20 to Dec 24',
          when: 'the employee attempts to submit Sick Leave for Dec 22',
          then: 'the system rejects the submission with message "Overlaps existing approved leave (Dec 20–Dec 24)" and prompts them to cancel or modify the existing request.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'er-q1',
        question: 'How would you design a Leave Balance feature so HR never asks "why does this employee have 14.5 days?"',
        focusArea: 'Ledger Architecture',
        answer:
          'Never store leave balance as a single mutable number. Design it as an immutable transaction ledger—like a bank statement—recording every monthly accrual (+1.67 days), approved leave (-2 days), carryover cap adjustment, and manual HR override. The current balance is simply the sum of ledger transactions.'
      },
      {
        id: 'er-q2',
        question: 'Why do HRIS document folders need separate partitions like "Restricted Medical" instead of one folder per employee?',
        focusArea: 'Privacy & Compliance',
        answer:
          'Regulations like HIPAA, ADA, and GDPR prohibit managers—and sometimes even general HR coordinators—from viewing medical notes or legal investigation files. Separating documents into permissioned buckets ensures a manager can download an offer letter or performance review without ever seeing a medical accommodation.'
      },
      {
        id: 'er-q3',
        question: 'What happens when a manager edits an employee’s timesheet after payroll cutoff?',
        focusArea: 'Payroll Integrity',
        answer:
          'Once a pay run is frozen, historical inputs for that disbursement cannot mutate. The HRIS should capture the delta as a "Retroactive Adjustment" record and automatically carry the monetary or hour difference into the next open pay period.'
      }
    ]
  },
  {
    id: 'lifecycle-management',
    number: '04',
    title: 'Employee Lifecycle Management',
    shortTitle: 'Lifecycle Management',
    category: 'Hire to Retire',
    estimatedMinutes: 14,
    summary:
      'Orchestrating every state transition from Recruitment through Onboarding, Mobility, Compensation, Performance Reviews, and secure Offboarding.',
    keyTakeaways: [
      'Model employment as a formal State Machine (Candidate -> Pre-Hire -> Active -> Leave of Absence -> Terminated -> Rehired).',
      'Every transition triggers cross-module side effects (compensation, equity, approvals, access).',
      'Offboarding is a high-stakes security event requiring synchronized payroll finalization and instant access revocation.'
    ],
    simpleExplanation: {
      overview:
        'Employee Lifecycle Management (often called Hire-to-Retire) connects isolated HR events into one continuous journey. Employees are recruited, onboarded, transferred, promoted, reviewed, placed on leave, and eventually offboarded. As a Product Owner, you design the transitions between these states so nothing falls through the cracks—especially at high-risk moments like promotions and involuntary terminations.',
      coreConcepts: [
        {
          term: 'Recruitment to Onboarding',
          detail:
            'Requisition approval -> Candidate pipeline -> Offer signed -> Pre-hire creation without duplicate manual typing.'
        },
        {
          term: 'Internal Mobility (Transfers & Promotions)',
          detail:
            'Updating job title, band, compensation, reporting line, and potentially legal entity/country while preserving tenure.'
        },
        {
          term: 'Performance & Compensation Cycles',
          detail:
            'Goal setting -> 360/Manager appraisals -> Calibration -> Merit/Bonus recommendations feeding approved salary increases.'
        },
        {
          term: 'Offboarding & Exit Processes',
          detail:
            'Voluntary or involuntary termination workflows: final paycheck calculation (unused PTO payout), laptop return, exit survey, and instant SSO/VPN revocation.'
        }
      ]
    },
    businessExample: {
      companyContext: 'CloudScale Software (950 employees globally)',
      challenge:
        'When an employee resigned, HR emailed IT to shut off access, emailed Payroll to pay out unused vacation, and sent a Google Form for an exit survey. During an audit, CloudScale discovered 6 former employees still had active VPN/GitHub access 10 days after leaving.',
      hrisSolution:
        'The PO built an automated Offboarding Orchestrator. Selecting "Voluntary" vs "Involuntary" termination sets the exact access-revocation timing: immediate API kill-switch on involuntary termination, or 17:00 local time on the final day for voluntary exits—alongside automated PTO payout export to Payroll.',
      measurableOutcome:
        '100% same-day access revocation compliance on SOC2 Type II audit and zero delayed final paychecks.'
    },
    productRequirement: {
      objective:
        'Implement a governed Hire-to-Retire lifecycle state machine that automates cross-system triggers for promotions, transfers, leaves, and exits.',
      functionalRules: [
        'Enforce valid worker status transitions: Pre-Hire -> Active -> Leave of Absence / Active -> Terminated -> Rehire (Pre-Hire).',
        'Support multi-step Approval Chains for Promotions/Transfers (Hiring Manager -> HRBP -> Finance/Budget Owner -> Exec Approver) before committing effective-dated changes.',
        'On Termination initiation, classify as Voluntary or Involuntary and require a Termination Reason Code plus Last Working Day vs Legal Termination Date.',
        'Generate an automated Offboarding Packet: Final Pay/PTO accrual snapshot for Payroll, Asset Return checklist for IT, Knowledge Transfer tasks for Manager, and Exit Survey link.'
      ],
      dataAndSecurity: [
        'Fire immediate SCIM/Webhook deactivation events to Identity Providers (Okta/Azure AD) at the configured revocation timestamp (immediate for involuntary exits).',
        'Automatically convert terminated employee portal access to a restricted "Alumni Self-Service" mode (view-only historical W-2s/payslips via personal email).'
      ],
      edgeCases: [
        'Rehiring a former employee: Match by National ID/SSN or email to link the new hire to their existing employee_id, preserving historical records while resetting leave eligibility or bridging tenure per company policy.',
        'Resignation retraction: Allow HR to cancel a scheduled voluntary termination prior to Last Working Day, automatically halting IT de-provisioning.',
        'Promotion mid-review cycle: Ensure performance appraisals reference the manager who supervised the employee for the majority of the review period, or split review ownership.'
      ]
    },
    userStory: {
      storyId: 'HRIS-419',
      title: 'Automated Involuntary Offboarding & Access Revocation',
      asA: 'HR Business Partner',
      iWantTo: 'initiate an involuntary termination with an immediate revocation option',
      soThat: 'IT systems revoke access instantly while Payroll and Facilities receive exact final-pay and asset-recovery tasks.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Immediate access revocation on involuntary termination',
          given: 'an Active employee with SSO/Okta integration enabled',
          when: 'the HRBP submits an Involuntary Termination with Revocation = "Immediate"',
          then: 'the HRIS dispatches a de-provision API call to the IdP within 10 seconds, updates worker status to "Terminated", and disables internal login.'
        },
        {
          id: 'AC-2',
          scenario: 'Final PTO payout snapshot generation',
          given: 'a California-based employee with 42.5 accrued PTO hours',
          when: 'their termination is finalized with last_working_day = today',
          then: 'the system freezes PTO accrual, calculates 42.5 hours as "Terminal PTO Payout", and exports a flagged item to the Payroll queue.'
        },
        {
          id: 'AC-3',
          scenario: 'Alumni portal fallback access',
          given: 'a Terminated employee whose corporate email is disabled',
          when: 'the former employee visits the Alumni Portal using their verified personal email',
          then: 'they can download historical payslips and tax forms (W-2) without accessing any internal org charts, directories, or active company data.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'lc-q1',
        question: 'Why do HRIS platforms distinguish between "Last Working Day" and "Termination Date"?',
        focusArea: 'HR Domain Nuance',
        answer:
          'An employee’s Last Working Day might be Friday (when IT revokes laptop/VPN access), while their legal Termination Date is Sunday or end-of-month for benefits coverage or garden leave. Separating these two dates lets Security lock systems on Friday while Benefits and Payroll stay accurate through Sunday.'
      },
      {
        id: 'lc-q2',
        question: 'How should an HRIS handle an employee who leaves and is rehired 18 months later?',
        focusArea: 'Identity & Data Continuity',
        answer:
          'You should never create a brand-new duplicate worker ID—doing so breaks payroll tax history and historical headcount analytics. Instead, match the candidate against historical records, reactivate the core Worker identity with a new Employment Assignment record, and apply configurable "Bridged Service" rules for PTO tenure.'
      },
      {
        id: 'lc-q3',
        question: 'What happens if an employee is promoted right in the middle of an annual performance review?',
        focusArea: 'Cross-Module Edge Cases',
        answer:
          'If manager-routing updates live mid-cycle, the brand-new manager gets asked to review someone they just met 2 weeks ago. The PO requirement should freeze or assign review ownership to the prior manager—or enable dual-manager feedback—based on a configurable "minimum days supervised" threshold.'
      }
    ]
  },
  {
    id: 'hris-modules',
    number: '05',
    title: 'HRIS Modules & Data Flow',
    shortTitle: 'HRIS Modules',
    category: 'System Architecture',
    estimatedMinutes: 13,
    summary:
      'Understanding how Core HR acts as the hub connecting ATS, Onboarding, Time & Attendance, Payroll, Performance, LMS, and Benefits through clean data contracts.',
    keyTakeaways: [
      'Core HR is the System of Record (SoR)—specialized modules consume worker/org data from Core HR.',
      'Define strict Ownership: ATS owns candidate data; Core HR owns job/status; Payroll owns tax/gross-to-net.',
      'Choose Event-Driven Webhooks/SCIM for real-time security/onboarding and scheduled batch feeds (EDI/SFTP) for benefits/payroll.'
    ],
    simpleExplanation: {
      overview:
        'An HRIS is rarely one monolithic block of code—it is an ecosystem of specialized modules sharing a single employee spine. Core HR sits at the center as the System of Record. Whenever a hire, promotion, or termination occurs in Core HR, structured events flow outward to Payroll, Identity (Okta), Benefits, Learning (LMS), and Performance—while operational outputs (like approved overtime or performance ratings) flow back in.',
      coreConcepts: [
        {
          term: 'Core HR (System of Record)',
          detail:
            'The central hub owning employee_id, legal profile, job history, reporting hierarchy, and employment status.'
        },
        {
          term: 'Upstream Feeder: ATS (Recruiting)',
          detail:
            'Owns job requisitions, applicants, and interview scorecards. Hands off hired candidates to Onboarding/Core HR once an offer is signed.'
        },
        {
          term: 'Operational Consumers: Time, Payroll & Benefits',
          detail:
            'Time & Attendance tracks hours/leave and feeds Payroll. Core HR feeds salary/address to Payroll and eligibility tiers to Benefits carriers (EDI 834).'
        },
        {
          term: 'Talent & Enablement: Performance & LMS',
          detail:
            'Performance reads org hierarchy for review routing and writes final ratings/comp recommendations back. LMS auto-assigns compliance training by role/region.'
        }
      ]
    },
    businessExample: {
      companyContext: 'Apex Health Systems (4,500 clinical and corporate staff)',
      challenge:
        'Apex bought separate point solutions for Recruiting, HR, Timekeeping, and Learning. Because there was no defined System of Record, nurses changed departments in Timekeeping without HR knowing, causing wrong overtime pay and expired compliance certifications.',
      hrisSolution:
        'The PO established Core HR as the strict System of Record. Downstream tools were set to read-only for department, manager, and status fields via REST webhooks. All transfers had to originate in Core HR, propagating within 2 minutes to Timekeeping, LMS (auto-enrolling clinic safety courses), and Payroll.',
      measurableOutcome:
        'Eliminated 100% of cross-system org chart drift and cut compliance training onboarding lag from 12 days to 15 minutes.'
    },
    productRequirement: {
      objective:
        'Establish an integration contract and event-bus architecture uniting Core HR with internal modules and third-party ecosystems without data drift.',
      functionalRules: [
        'Enforce Single Source of Truth ownership: external modules cannot mutate Core HR master fields (status, manager, job_code) directly; they consume read-only webhooks or APIs.',
        'Publish canonical Domain Events (employee.hired, employee.job_changed, employee.terminated, leave.approved) with idempotency keys and schema versioning.',
        'Support bi-directional sync only where explicitly owned (e.g., Performance writes rating_id back to Core HR; Time writes approved_hours to Payroll).',
        'Provide an Admin Integration Health View showing failed webhook deliveries, retry counts, and payload validation errors.'
      ],
      dataAndSecurity: [
        'Sign all outbound webhooks with HMAC-SHA256 signatures and enforce OAuth 2.0 / mTLS on API endpoints.',
        'Scope integration API tokens strictly (e.g., LMS token can read department/title/email, never SSN or salary).'
      ],
      edgeCases: [
        'Out-of-order events: If an "employee.job_changed" event arrives before "employee.hired" during a bulk import, the consumer uses event timestamps/sequence IDs or dead-letter retry queues.',
        'Sync failure during termination: A failed IdP/Okta revocation webhook triggers an immediate PagerDuty/Slack security alert to IT Ops rather than failing silently.'
      ]
    },
    userStory: {
      storyId: 'HRIS-503',
      title: 'Scoped LMS Enrollment Trigger on Department Transfer',
      asA: 'Compliance & Learning Lead',
      iWantTo: 'automatically receive department and location change events from Core HR into the LMS',
      soThat: 'transferred employees are immediately assigned mandatory role-specific certifications without exposing sensitive payroll data.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Webhook emission on role/department change',
          given: 'an active employee moves from "Corporate IT" to "Clinical Operations"',
          when: 'the Core HR effective date arrives',
          then: 'Core HR emits an employee.job_changed event containing employee_id, department, job_code, and work_country within 60 seconds.'
        },
        {
          id: 'AC-2',
          scenario: 'Least-privilege payload filtering',
          given: 'the LMS integration webhook subscription',
          when: 'the event payload is serialized',
          then: 'it strictly excludes PII and compensation attributes (SSN, home_address, base_salary, bank_account).'
        },
        {
          id: 'AC-3',
          scenario: 'Dead-letter retry on downstream outage',
          given: 'the LMS API returns HTTP 503 Service Unavailable',
          when: 'Core HR attempts to deliver the event',
          then: 'the message enters an exponential backoff retry queue (up to 5 attempts) and logs an actionable alert in the Integration Error Log if still unresolved.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'mod-q1',
        question: 'In an integrated HR tech stack, what does "System of Record" mean and why does it matter to a PO?',
        focusArea: 'Architecture Ownership',
        answer:
          'The System of Record is the single authoritative database for a specific data domain. Core HR is the System of Record for employee identity, status, and org hierarchy. As a PO, if two systems allow editing the same field (like manager or address), you get split-brain data conflicts—so you must define one write-master and make everywhere else read-only.'
      },
      {
        id: 'mod-q2',
        question: 'When would you choose real-time APIs/webhooks versus scheduled batch files (SFTP/EDI) for HRIS integrations?',
        focusArea: 'Integration Trade-offs',
        answer:
          'Use real-time APIs/webhooks when latency creates security or user risk—like IT provisioning/de-provisioning (SCIM) or ATS-to-Onboarding handoff. Use scheduled batch files (like EDI 834 or payroll flat files) when legacy third-party vendors (health insurance carriers, 401k providers, banks) only process daily or weekly settlement windows.'
      },
      {
        id: 'mod-q3',
        question: 'How do you prevent a downstream integration like Slack or LMS from leaking salary data?',
        focusArea: 'Data Minimization',
        answer:
          'By enforcing field-level API scopes and role-specific integration profiles. Every integration gets an explicit allow-list of attributes it needs—Slack needs name, title, and manager; it never gets access to compensation, national ID, or leave reason codes.'
      }
    ]
  },
  {
    id: 'po-responsibilities',
    number: '06',
    title: 'Product Owner Responsibilities',
    shortTitle: 'PO Responsibilities',
    category: 'Execution & Delivery',
    estimatedMinutes: 12,
    summary:
      'How an HRIS Product Owner translates complex legal, payroll, and people-ops workflows into crisp PRDs, testable user stories, prioritized backlogs, and sprint execution.',
    keyTakeaways: [
      'Interview all 4 HR personas: HR Admin, Payroll, People Manager, and Employee—their incentives often conflict.',
      'Compliance, Payroll accuracy, and Security always outrank cosmetic UI polish in backlog prioritization.',
      'Write User Stories with explicit RBAC, state transitions, and negative/edge-case Acceptance Criteria.'
    ],
    simpleExplanation: {
      overview:
        'Being an HRIS Product Owner is different from consumer tech because your users cannot "churn" easily—they are employees legally bound to your workflows, and mistakes affect people’s paychecks and privacy. You bridge HR Legal, Payroll, IT Security, and Engineering. Your job is to turn vague stakeholder requests ("We need better onboarding") into structured PRDs, unambiguous edge-case rules, and shippable sprint stories.',
      coreConcepts: [
        {
          term: 'Requirement Gathering Across Personas',
          detail:
            'Shadow HR Admins doing manual workarounds, audit Payroll error tickets, and interview Managers who abandon clunky approval tools.'
        },
        {
          term: 'Writing HR-Grade PRDs',
          detail:
            'Every HRIS PRD must explicitly cover: Data Model changes, Effective Dating behavior, RBAC permissions matrix, Notification triggers, and Audit Logging.'
        },
        {
          term: 'User Stories & Gherkin AC',
          detail:
            'Decompose epics into vertical slices. Use Given/When/Then criteria covering happy paths, permission denials, and validation errors.'
        },
        {
          term: 'Backlog Prioritization & Dev Coordination',
          detail:
            'Prioritize Statutory Compliance & Payroll Accuracy first, followed by Operational Automation (hours saved) and Employee Self-Service UX.'
        }
      ]
    },
    businessExample: {
      companyContext: 'B2B SaaS HRIS Vendor (supporting 600 mid-market customers)',
      challenge:
        'Sales demanded a flashy AI Org Chart Redesign, Customer Success wanted Custom Dashboard Themes, and Compliance flagged an upcoming statutory paid-sick-leave law in 3 US states taking effect in 90 days.',
      hrisSolution:
        'The PO ran a weighted prioritization matrix (Cost of Delay + Regulatory Risk + Engineering Effort). The PO scheduled the statutory sick-leave accrual engine into Sprints 1–3 with hard legal deadlines, deferred Custom Themes, and scoped a lightweight org-chart search improvement for Sprint 4.',
      measurableOutcome:
        '100% of affected customers stayed legally compliant before deadline, avoiding customer churn and regulatory penalties.'
    },
    productRequirement: {
      objective:
        'Standardize the Product Owner discovery-to-delivery workflow so engineering sprints ship compliant, well-scoped HRIS capabilities with minimal rework.',
      functionalRules: [
        'Require a Role Permission Matrix (Employee / Manager / HR Admin / Payroll Admin) inside every PRD before sprint refinement.',
        'Break large HR initiatives (e.g., "Performance Cycles") into testable iterative slices (Cycle Setup -> Self-Review -> Manager Review -> Calibration -> Release).',
        'Pair every functional user story with at least one Negative/Validation Acceptance Criterion and Audit Log requirement.',
        'Include Feature Flagging and Data Migration backfills in Definition of Done for schema-changing stories.'
      ],
      dataAndSecurity: [
        'Validate PII exposure and GDPR/SOC2 impact during Sprint Refinement with Security/Dev Leads before assigning story points.',
        'Use anonymized synthetic seed data in staging environments—never copy production employee PII to dev/QA.'
      ],
      edgeCases: [
        'Conflicting stakeholder priority: When HR Ops wants speed (auto-approve edits) and Legal wants control (2-step approval), propose configurable policy toggles rather than hardcoding either extreme.',
        'Mid-sprint regulatory change: Maintain a 15% sprint capacity buffer during tax/year-end quarters for urgent compliance patches.'
      ]
    },
    userStory: {
      storyId: 'HRIS-602',
      title: 'Role-Based Permission Matrix Validation in PRD Template',
      asA: 'HRIS Product Owner',
      iWantTo: 'standardize an RBAC & Auditability checklist in every feature specification before engineering estimation',
      soThat: 'developers never discover missing privacy or approval edge cases halfway through a sprint.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Refinement readiness gate',
          given: 'a draft User Story for a new compensation or employee record feature',
          when: 'the PO presents the story in Sprint Refinement',
          then: 'it explicitly lists Create/Read/Update/Delete rights for Employee, Manager, HRBP, and Payroll Admin roles.'
        },
        {
          id: 'AC-2',
          scenario: 'Edge-case coverage verification',
          given: 'a workflow story involving dates or status transitions',
          when: 'QA reviews Acceptance Criteria',
          then: 'at least one criterion defines timezone handling, retroactive edits, and unauthorized role denial (HTTP 403).'
        }
      ]
    },
    interviewQA: [
      {
        id: 'po-q1',
        question: 'How do you prioritize conflicting requests from Sales, HR Ops, and Compliance on an HRIS backlog?',
        focusArea: 'Prioritization Frameworks',
        answer:
          'I categorize backlog items into 4 tiers: (1) Legal/Compliance & Payroll Accuracy—non-negotiable deadlines with zero tolerance for error; (2) Security & Data Integrity; (3) High-frequency HR Ops automation that removes manual bottlenecks; and (4) UX enhancements or Sales-driven differentiators. Within tiers 3 and 4, I score by RICE (Reach, Impact, Confidence, Effort).'
      },
      {
        id: 'po-q2',
        question: 'How do you translate a vague HR request like "Managers hate our performance review tool" into developer-ready stories?',
        focusArea: 'Discovery & Decomposition',
        answer:
          'First, I pull completion telemetry and shadow 3–5 managers during an active review cycle to pinpoint the exact friction (e.g., too many clicks, missing past feedback context, or no draft auto-save). Then I isolate measurable outcomes and write thin vertical user stories—like adding an inline 1:1 notes drawer and 30-second draft auto-save—with clear Gherkin acceptance criteria.'
      },
      {
        id: 'po-q3',
        question: 'What makes writing Acceptance Criteria for an HRIS harder than typical CRUD apps?',
        focusArea: 'Technical & Domain Rigor',
        answer:
          'Three hidden complexities: timezones and effective dates (when does a change take effect?), multi-role visibility (who can see what field?), and downstream side effects (how does this change affect payroll or Okta?). Good HRIS acceptance criteria always test permissions, dates, and audit logs alongside the happy path.'
      }
    ]
  },
  {
    id: 'practical-scenarios',
    number: '07',
    title: 'Practical HRIS Scenarios',
    shortTitle: 'Practical Scenarios',
    category: 'PO Decision Making',
    estimatedMinutes: 15,
    summary:
      'Real-world HRIS product dilemmas—retroactive pay raises, mid-review manager changes, employee rehires, and global leave compliance—and how a senior PO resolves them.',
    keyTakeaways: [
      'Always trace a scenario through Data Model -> Payroll/Compliance -> Security -> User Experience.',
      'Retroactive changes require automated proration/delta calculation rather than manual HR spreadsheets.',
      'Global HRIS features must separate universal workflow engines from country-specific policy rules.'
    ],
    simpleExplanation: {
      overview:
        'In Product Owner interviews, you are rarely asked to define "What is an HRIS?"—you are given messy real-world scenarios to test your product judgment. Interviewers want to see how you spot hidden downstream impacts (especially on payroll, permissions, and audit logs), communicate trade-offs, and design clean, configurable solutions instead of brittle one-off hacks.',
      coreConcepts: [
        {
          term: 'Scenario 1: Mid-Month Salary Change',
          detail:
            'A raise approved on May 20 backdated to May 1 requires automatic daily/hourly proration and a retro-pay line item in the May 31 payroll.'
        },
        {
          term: 'Scenario 2: Manager Change During Review Cycle',
          detail:
            'Transferring an employee mid-appraisal must preserve in-progress review ownership or enable co-review without wiping draft manager comments.'
        },
        {
          term: 'Scenario 3: Employee Rehire',
          detail:
            'Rehiring an ex-employee must prevent duplicate tax IDs, link historical employment, and apply "Tenure Bridging" policies accurately.'
        },
        {
          term: 'Scenario 4: Multi-Country Leave Rules',
          detail:
            'US PTO caps vs German statutory 20-day minimum carryover vs India Earned Leave encashment require a rule-engine abstraction, not hardcoded logic.'
        }
      ]
    },
    businessExample: {
      companyContext: 'GlobalTech Corp (expanding from US into Germany and India)',
      challenge:
        'HR approved a retroactive promotion effective 6 weeks earlier while Payroll had already closed two pay runs. Meanwhile, Germany’s Works Council rejected the US performance-rating export because employee data couldn’t leave EU-compliant storage boundaries.',
      hrisSolution:
        'The PO designed a Retroactive Compensation Delta Engine (auto-calculating backpay owed across closed pay periods) and introduced a Country Policy Configuration Layer decoupling statutory rules (leave minimums, data residency, approval gates) from the core workflow engine.',
      measurableOutcome:
        'Reduced manual retro-pay calculation errors to zero and passed German Works Council review 4 weeks ahead of launch.'
    },
    productRequirement: {
      objective:
        'Architect resilient retroactivity, identity continuity, and policy localization across core HRIS workflows.',
      functionalRules: [
        'Calculate prorated salary deltas automatically whenever compensation effective_from precedes the current open pay period.',
        'Decouple Performance Cycle Reviewer Assignment from live Org Chart updates once a cycle enters "In Progress", allowing explicit HR override.',
        'Detect potential Rehires during onboarding via National ID / DOB / Email matching and prompt HR to link to the prior worker_id.',
        'Parameterize leave policies (accrual cadence, statutory floor, carryover expiration date, payout-on-exit) per Country/Legal Entity.'
      ],
      dataAndSecurity: [
        'Tag every retroactive adjustment with original_period_id, delta_amount, and approved_by for financial audit.',
        'Enforce regional data residency or Works Council consent flags on cross-border analytics exports.'
      ],
      edgeCases: [
        'Negative retro adjustment: If a salary decrease or unpaid leave is entered retroactively, cap paycheck deductions to statutory minimum-wage floors and notify Payroll Admin.',
        'Partial-day termination/raise: Align proration divisor rules (calendar days vs working days in the month) to local labor law.'
      ]
    },
    userStory: {
      storyId: 'HRIS-705',
      title: 'Automated Retroactive Salary Proration & Backpay Item',
      asA: 'Compensation & Payroll Specialist',
      iWantTo: 'automatically calculate prorated backpay when a salary raise is entered with a past effective date',
      soThat: 'employees receive exact owed pay on their next paycheck without error-prone manual Excel calculations.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Backdated salary increase spanning a closed pay period',
          given: 'an employee earning $6,000/month paid semi-monthly, with May 1–15 already paid and closed',
          when: 'HR approves a raise to $7,200/month effective May 1 on May 18',
          then: 'the system saves the compensation history effective May 1, computes a $600 retro delta for May 1–15, and adds a labeled line item "Retroactive Salary (May 1–15)" to the May 16–31 pay run.'
        },
        {
          id: 'AC-2',
          scenario: 'Audit trail transparency on employee payslip',
          given: 'a retro-pay item included in the May 16–31 payroll',
          when: 'the employee downloads their payslip',
          then: 'regular pay ($3,600) and retroactive adjustment ($600) appear as distinct line items rather than one unexplained lump sum.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'ps-q1',
        question: 'An HR Director asks to backdate a salary raise by 45 days. Walk me through what your product needs to handle.',
        focusArea: 'Retroactive Payroll & Accounting',
        answer:
          'First, update the compensation table with an effective date 45 days prior without overwriting the old salary row. Second, detect how many closed pay runs fall in that 45-day window and calculate the exact prorated delta (checking working-day vs calendar-day rules). Third, push a clearly labeled "Retro Pay" earning code into the next open payroll batch, and notify Finance if cost-center accruals need adjustment.'
      },
      {
        id: 'ps-q2',
        question: 'How do you design an HRIS feature for 10 countries without creating 10 separate codebases?',
        focusArea: 'Scalable Product Architecture',
        answer:
          'By separating the Core Engine from Country Policy Configurations. The core engine handles universal concepts—accrual math, approval routing, state transitions—while country rules (minimum vacation days, tax ID regex, notice periods, payout laws) live in versioned configuration tables managed by Compliance/Ops.'
      },
      {
        id: 'ps-q3',
        question: 'What would you do if an engineering lead proposes building a quick workaround that skips audit logging to hit a release date?',
        focusArea: 'PO Judgment & Governance',
        answer:
          'In HRIS, audit logging is non-negotiable for PII, compensation, and status changes because it is a legal and SOC2 requirement. I would push back on cutting audit logs and instead reduce UI scope—for example, shipping the backend event + CSV export first while deferring the admin analytics chart to the next sprint.'
      }
    ]
  },
  {
    id: 'tools-and-examples',
    number: '08',
    title: 'HRIS Tools & Platforms',
    shortTitle: 'Tools & Platforms',
    category: 'Market Landscape',
    estimatedMinutes: 12,
    summary:
      'Comparing market-leading platforms—Workday, SAP SuccessFactors, BambooHR, and Zoho People—from an architectural and Product Owner perspective.',
    keyTakeaways: [
      'Workday uses an in-memory Object Data Model with unified Core HR, Finance, and Payroll for large enterprises.',
      'SAP SuccessFactors excels at massive global localization (100+ countries) and deep ERP integration.',
      'BambooHR wins SMB/Mid-Market UX and fast deployment; Zoho People shines in low-code customization and bundle value.'
    ],
    simpleExplanation: {
      overview:
        'As an HRIS Product Owner—whether you are building an internal HR platform, working at a SaaS HR vendor, or owning an enterprise Workday/SAP implementation—you need to understand how major HRIS platforms work under the hood. Different tools optimize for very different company sizes, data models, and customization philosophies.',
      coreConcepts: [
        {
          term: 'Workday (Enterprise Object Model)',
          detail:
            'Built around a unified Business Process Framework (BPF) and in-memory object graph (Workers, Positions, Supervisory Orgs). Heavy configuration, minimal code.'
        },
        {
          term: 'SAP SuccessFactors (Global Enterprise Suite)',
          detail:
            'Modular enterprise suite (Employee Central as Core HR) known for unmatched multi-country statutory compliance (100+ countries) and SAP S/4HANA ERP sync.'
        },
        {
          term: 'BambooHR (SMB & Mid-Market Favorite)',
          detail:
            'Intuitive, fast-to-deploy HRIS focused on employee experience, simple onboarding, PTO tracking, and open marketplace integrations for 50–1,000 employees.'
        },
        {
          term: 'Zoho People (Configurable Mid-Market / Low-Code)',
          detail:
            'Highly flexible, form-and-workflow-driven HRIS inside the Zoho ecosystem. Allows Ops teams to build custom forms, attendance rules, and approval flows cheaply.'
        }
      ]
    },
    businessExample: {
      companyContext: 'Series B Tech Startup (180 employees) scaling toward Series D (2,500 employees across 12 countries)',
      challenge:
        'At 180 employees, BambooHR was effortless and loved by staff. By 1,800 employees across Europe and APAC, HR hit scaling limits: lack of Position Management budgeting, complex multi-entity payroll consolidation, and rigid approval chains.',
      hrisSolution:
        'The HRIS Product Owner led a structured migration RFP: preserving BambooHR-like simplicity in employee self-service portals while adopting an enterprise Position-based HRIS (Workday / SuccessFactors) integrated cleanly with NetSuite Finance and global payroll aggregators.',
      measurableOutcome:
        'Finance gained real-time approved headcount tracking against budget, cutting monthly headcount reconciliation from 5 days to 2 hours.'
    },
    productRequirement: {
      objective:
        'Define clear platform evaluation and integration criteria when selecting, extending, or building against enterprise vs mid-market HRIS systems.',
      functionalRules: [
        'Determine whether the organization requires "Job Management" (employee holds a job title) vs "Position Management" (approved budgeted seat exists independently of the person filling it).',
        'Map every required country’s statutory localization (payroll, tax IDs, GDPR, works council) before shortlisting platforms.',
        'Prefer native configuration (Business Process steps, custom objects, webhook builders) over brittle external scripts whenever possible.',
        'Evaluate API rate limits, SCIM 2.0 support, and event webhook latency during technical due diligence.'
      ],
      dataAndSecurity: [
        'Verify SOC2 Type II, ISO 27001, and regional data residency certifications (EU/US) for every HR vendor.',
        'Audit SSO (SAML 2.0/OIDC) and SCIM provisioning compatibility with the company’s Identity Provider.'
      ],
      edgeCases: [
        'M&A Acquisitions: Integrating an acquired 300-person startup (on BambooHR) into a parent company (on Workday) requires a standardized data-mapping dictionary for job levels, cost centers, and leave balances.',
        'API Rate-Limit Throttling: Polling-based integrations on legacy HR platforms can fail during company-wide bonus cycles; implement delta-sync timestamps (modified_since).'
      ]
    },
    userStory: {
      storyId: 'HRIS-801',
      title: 'Position-Based Headcount Budget Validation',
      asA: 'Finance & HRIS Product Owner',
      iWantTo: 'require every new job requisition or backfill to link to an approved, budgeted Position ID',
      soThat: 'recruiting and onboarding never hire above approved department headcount budgets—matching enterprise Workday/SuccessFactors controls.',
      acceptanceCriteria: [
        {
          id: 'AC-1',
          scenario: 'Requisition linked to open budgeted position',
          given: 'a Finance-approved Position "POS-402 (Senior Backend Engineer, Dept: Platform)" with status = "Open"',
          when: 'a Hiring Manager creates a job requisition in the ATS/HRIS',
          then: 'they must select POS-402, and the requisition inherits cost_center, job_level, and salary_band automatically.'
        },
        {
          id: 'AC-2',
          scenario: 'Blocking unbudgeted duplicate hire',
          given: 'Position POS-402 is already filled by an active employee',
          when: 'a manager attempts to open a new offer against POS-402 without a termination/transfer scheduled',
          then: 'the system blocks submission and prompts the manager to request a new Position Approval from Finance.'
        }
      ]
    },
    interviewQA: [
      {
        id: 'te-q1',
        question: 'What is the difference between Workday and BambooHR from a Product Owner standpoint?',
        focusArea: 'Platform Architecture',
        answer:
          'BambooHR is employee-centric and built for speed—great for 50 to 1,000 employees where HR wants plug-and-play PTO, onboarding, and simple profiles. Workday is object- and position-centric—built for complex global enterprises where Finance and HR share strict Position Management, multi-level Business Process Frameworks, and deep audit controls.'
      },
      {
        id: 'te-q2',
        question: 'When would you recommend SAP SuccessFactors over other HRIS tools?',
        focusArea: 'Enterprise Fit',
        answer:
          'When a company operates across dozens of countries with heavy statutory labor complexity (manufacturing, retail, global conglomerates) or already runs SAP S/4HANA for Finance and ERP. SuccessFactors Employee Central has some of the deepest pre-built country localizations in the industry.'
      },
      {
        id: 'te-q3',
        question: 'Explain "Position Management" vs "Job Management" as if explaining to an engineering team.',
        focusArea: 'Core HR Data Modeling',
        answer:
          'In Job Management (common in SMB tools), attributes like department and salary band live on the employee—if they leave, the seat disappears. In Position Management (Workday/SuccessFactors), the "Seat" is its own persistent object with a budget and reporting line. Employees move in and out of seats, which lets Finance track vacant budgeted roles accurately.'
      }
    ]
  }
];
