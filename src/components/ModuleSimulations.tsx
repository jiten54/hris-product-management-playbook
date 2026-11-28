import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  RefreshCw,
  Database,
  GitBranch
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 01. EMPLOYEE PROFILE EFFECTIVE-DATE & RBAC EXPLORER                        */
/* -------------------------------------------------------------------------- */
export function EmployeeProfileExplorer() {
  const [roleView, setRoleView] = useState<'hr_admin' | 'manager' | 'employee'>('hr_admin');
  const [effectiveSnapshot, setEffectiveSnapshot] = useState<'2024' | '2025' | '2026'>('2026');

  const snapshots = {
    '2024': {
      dateRange: '2024-03-01 to 2025-09-14',
      status: 'Active · Historical Record',
      title: 'Financial Analyst II',
      department: 'Corporate Finance',
      costCenter: 'CC-210 (NYC)',
      location: 'New York, NY (Hybrid)',
      manager: 'Elena Rostova (VP Finance)',
      salary: '$98,000 / yr',
      reason: 'Initial Hire'
    },
    '2025': {
      dateRange: '2025-09-15 to 2026-10-31',
      status: 'Active · Historical Record',
      title: 'Senior Financial Analyst',
      department: 'Corporate Finance',
      costCenter: 'CC-210 (NYC)',
      location: 'New York, NY (Hybrid)',
      manager: 'Elena Rostova (VP Finance)',
      salary: '$112,000 / yr',
      reason: 'Annual Merit Promotion'
    },
    '2026': {
      dateRange: '2026-11-01 to Present',
      status: 'Active · Current Record',
      title: 'Operations Product Manager',
      department: 'Logistics Product',
      costCenter: 'CC-405 (ATX)',
      location: 'Austin, TX (Remote)',
      manager: 'Marcus Vance (Director of Product)',
      salary: '$138,000 / yr',
      reason: 'Internal Mobility Transfer'
    }
  };

  const current = snapshots[effectiveSnapshot];

  const canSeeCompensation = roleView === 'hr_admin' || roleView === 'manager' || roleView === 'employee';
  const canSeePII = roleView === 'hr_admin' || roleView === 'employee';
  const canSeeAuditNotes = roleView === 'hr_admin';

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Sandbox: Effective-Dated Record & Field-Level RBAC
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Switch viewer role and timeline snapshot to see how Core HR preserves history while masking sensitive fields.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Role View">
            {[
              { id: 'hr_admin', label: 'HR Admin' },
              { id: 'manager', label: 'Direct Manager' },
              { id: 'employee', label: 'Self-Service' }
            ].map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setRoleView(role.id as typeof roleView)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  roleView === role.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="font-medium text-slate-900">Worker ID: EMP-00482</span>
          <span aria-hidden="true">·</span>
          <span>Sara Chen (Legal: Mei-Ling Chen)</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{current.dateRange}</span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Effective Date">
          {[
            { id: '2024', label: '2024-03-01 (Hire)' },
            { id: '2025', label: '2025-09-15 (Promo)' },
            { id: '2026', label: '2026-11-01 (Transfer)' }
          ].map((snap) => (
            <button
              key={snap.id}
              type="button"
              onClick={() => setEffectiveSnapshot(snap.id as typeof effectiveSnapshot)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums ${
                effectiveSnapshot === snap.id
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {snap.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-xs font-medium text-slate-500">Job & Organization</div>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Title</dt>
              <dd className="font-medium text-slate-900 text-right">{current.title}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Department</dt>
              <dd className="font-medium text-slate-900 text-right">{current.department}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Cost Center</dt>
              <dd className="font-mono text-xs font-medium text-slate-900 text-right tabular-nums">{current.costCenter}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Location</dt>
              <dd className="font-medium text-slate-900 text-right">{current.location}</dd>
            </div>
          </dl>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-xs font-medium text-slate-500">Reporting & Compensation</div>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Manager</dt>
              <dd className="font-medium text-slate-900 text-right">{current.manager}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Change Reason</dt>
              <dd className="font-medium text-slate-900 text-right">{current.reason}</dd>
            </div>
            <div className="flex justify-between gap-2 items-center">
              <dt className="text-slate-500">Base Salary</dt>
              <dd className="font-mono text-xs font-medium text-slate-900 text-right tabular-nums flex items-center gap-1.5">
                {canSeeCompensation ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{current.salary}</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-400">Restricted</span>
                  </>
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-2 items-center">
              <dt className="text-slate-500">State</dt>
              <dd className="text-xs font-medium text-emerald-700 text-right">{current.status}</dd>
            </div>
          </dl>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-xs font-medium text-slate-500">Regulated PII & Tax Layer</div>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2 items-center">
              <dt className="text-slate-500">SSN / Nat ID</dt>
              <dd className="font-mono text-xs text-right tabular-nums flex items-center gap-1.5">
                {canSeePII ? (
                  <span className="text-slate-900">***-**-4819 (Masked)</span>
                ) : (
                  <span className="text-rose-700 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Hidden for Manager
                  </span>
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-2 items-center">
              <dt className="text-slate-500">Home Address</dt>
              <dd className="text-xs text-right">
                {canSeePII ? (
                  <span className="text-slate-900">
                    {effectiveSnapshot === '2026' ? '742 Congress Ave, Austin TX' : '88 Fulton St, New York NY'}
                  </span>
                ) : (
                  <span className="text-rose-700 flex items-center justify-end gap-1">
                    <Lock className="w-3.5 h-3.5" /> Hidden for Manager
                  </span>
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-2 items-center">
              <dt className="text-slate-500">Audit Notes</dt>
              <dd className="text-xs text-right">
                {canSeeAuditNotes ? (
                  <span className="text-emerald-700 font-medium">Full Mutation History Visible</span>
                ) : (
                  <span className="text-slate-500">HR Admin Only</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. ONBOARDING STATE MACHINE & EDGE-CASE PIPELINE                          */
/* -------------------------------------------------------------------------- */
export function OnboardingPipelineSim() {
  const [scenario, setScenario] = useState<'happy' | 'bgc_hold' | 'date_pushed' | 'rescinded'>('happy');

  const stageMap = {
    happy: [
      { stage: '01. Offer Signed', owner: 'ATS Webhook', status: 'Completed', tone: 'nominal', note: 'Pre-Hire record created (EMP-00912)' },
      { stage: '02. Pre-Boarding Docs', owner: 'New Hire', status: 'Completed', tone: 'nominal', note: 'W-4, Direct Deposit & NDA e-signed T-9d' },
      { stage: '03. Background & I-9', owner: 'HR Compliance', status: 'Verified', tone: 'nominal', note: 'Criminal check clear; I-9 Sec 1 complete' },
      { stage: '04. IT SCIM Provision', owner: 'Identity / MDM', status: 'Staged (T-7d)', tone: 'nominal', note: 'Okta staged; MacBook shipped via FedEx' },
      { stage: '05. Day 1 Activation', owner: 'Core HR Cron', status: 'Ready', tone: 'nominal', note: 'Auto-flips Pre-Hire to Active at 00:01' }
    ],
    bgc_hold: [
      { stage: '01. Offer Signed', owner: 'ATS Webhook', status: 'Completed', tone: 'nominal', note: 'Pre-Hire record created' },
      { stage: '02. Pre-Boarding Docs', owner: 'New Hire', status: 'Completed', tone: 'nominal', note: 'Tax & bank details encrypted in vault' },
      { stage: '03. Background & I-9', owner: 'HR Compliance', status: 'Pending Review', tone: 'warning', note: 'Prior employment verification flagged' },
      { stage: '04. IT SCIM Provision', owner: 'Identity / MDM', status: 'Blocked by Gate', tone: 'error', note: 'Prod GitHub/AWS access held until BGC clears' },
      { stage: '05. Day 1 Activation', owner: 'Core HR Cron', status: 'On Hold', tone: 'warning', note: 'HR Legal alerted 72h prior to start date' }
    ],
    date_pushed: [
      { stage: '01. Offer Signed', owner: 'ATS Webhook', status: 'Completed', tone: 'nominal', note: 'Start date shifted +7 days by HR' },
      { stage: '02. Pre-Boarding Docs', owner: 'New Hire', status: 'Locked Done', tone: 'nominal', note: 'Completed docs preserved without reset' },
      { stage: '03. Background & I-9', owner: 'HR Compliance', status: 'Rescheduled', tone: 'nominal', note: 'I-9 Section 2 deadline shifted +7 days' },
      { stage: '04. IT SCIM Provision', owner: 'Identity / MDM', status: 'Updated T-7d', tone: 'warning', note: 'Okta activation & IT ticket date updated' },
      { stage: '05. Day 1 Activation', owner: 'Core HR Cron', status: 'Deferred +7d', tone: 'nominal', note: 'Payroll start date moved to next pay cycle' }
    ],
    rescinded: [
      { stage: '01. Offer Signed', owner: 'ATS Webhook', status: 'Voided', tone: 'error', note: 'HR marked status = "Offer Rescinded"' },
      { stage: '02. Pre-Boarding Docs', owner: 'New Hire', status: 'Revoked', tone: 'error', note: 'Pre-boarding magic link token invalidated' },
      { stage: '03. Background & I-9', owner: 'HR Compliance', status: 'Cancelled', tone: 'error', note: 'Vendor check cancelled; PII purged per policy' },
      { stage: '04. IT SCIM Provision', owner: 'Identity / MDM', status: 'De-Provisioned', tone: 'error', note: 'Okta staged user deleted; laptop recall fired' },
      { stage: '05. Day 1 Activation', owner: 'Core HR Cron', status: 'Aborted', tone: 'error', note: 'No payroll entry created; ATS notified' }
    ]
  };

  const stages = stageMap[scenario];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Sandbox: Onboarding State Machine & Exception Handling
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Trigger common onboarding exceptions to see how a resilient workflow protects IT security, legal compliance, and payroll.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'happy', label: 'Standard Happy Path' },
            { id: 'bgc_hold', label: 'BGC Flagged' },
            { id: 'date_pushed', label: 'Start Date +7 Days' },
            { id: 'rescinded', label: 'Offer Rescinded' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenario(item.id as typeof scenario)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scenario === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-5 gap-3">
        {stages.map((item) => {
          const badgeColor =
            item.tone === 'nominal'
              ? 'text-emerald-700'
              : item.tone === 'warning'
              ? 'text-amber-700'
              : 'text-rose-700';

          const StatusIcon =
            item.tone === 'nominal' ? CheckCircle2 : item.tone === 'warning' ? AlertTriangle : XCircle;

          return (
            <div key={item.stage} className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500">{item.owner}</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">{item.stage}</div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200">
                <div className={`flex items-center gap-1.5 text-xs font-semibold ${badgeColor}`}>
                  <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.status}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.note}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. RECORDS VAULT & PAYROLL CUTOFF FREEZE SIMULATOR                        */
/* -------------------------------------------------------------------------- */
export function RecordsPayrollCutoffSim() {
  const [periodState, setPeriodState] = useState<'open' | 'locked' | 'retro'>('open');

  const states = {
    open: {
      badge: 'Open Pay Window (Nov 1 – Nov 14)',
      tone: 'text-emerald-700',
      Icon: Unlock,
      timesheetBehavior: 'Managers can approve or edit daily hours and overtime directly inside the Nov 1–14 batch.',
      leaveBehavior: 'Approved PTO/Sick requests deduct from the employee leave ledger and sync immediately to Regular vs PTO earning codes.',
      auditOutput: 'Batch status: Draft · 142 timesheets pending approval · Cutoff in 48 hours.'
    },
    locked: {
      badge: 'Payroll Cutoff Frozen (T-2 Days)',
      tone: 'text-amber-700',
      Icon: Lock,
      timesheetBehavior: 'Nov 1–14 timesheets are strictly READ-ONLY. Direct deposit ACH/SEPA batch is calculating gross-to-net taxes.',
      leaveBehavior: 'New leave requests for Nov 1–14 are blocked from altering the locked snapshot.',
      auditOutput: 'Snapshot Hash: #PR-2026-11A · Locked by Payroll Admin · Zero mid-run mutations permitted.'
    },
    retro: {
      badge: 'Post-Cutoff Edit -> Retro Queue',
      tone: 'text-blue-700',
      Icon: RefreshCw,
      timesheetBehavior: 'Manager submitted +3.5 missed overtime hours for Nov 10 after lock. System blocks mutation of Nov 1–14 check.',
      leaveBehavior: 'System generates a Retroactive Adjustment (+3.5 hrs @ 1.5x) automatically queued into the Nov 15–28 pay run.',
      auditOutput: 'Delta Ticket RETRO-884 created · Payslip displays distinct "Retro Overtime (Nov 10)" line item.'
    }
  };

  const active = states[periodState];
  const ActiveIcon = active.Icon;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Sandbox: Payroll Cutoff Lock & Document Security Partitions
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Simulate how Core Records protect an active payroll disbursement while handling late manager corrections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'open', label: '1. Open Pay Period' },
            { id: 'locked', label: '2. Cutoff Freeze' },
            { id: 'retro', label: '3. Late Edit (Retro)' }
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setPeriodState(btn.id as typeof periodState)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                periodState === btn.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-lg bg-slate-50 border border-slate-200">
          <div className={`flex items-center gap-2 text-sm font-semibold ${active.tone}`}>
            <ActiveIcon className="w-4 h-4" />
            <span>{active.badge}</span>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div>
              <span className="font-semibold text-slate-900">Time & Attendance Rule: </span>
              <span className="text-slate-700">{active.timesheetBehavior}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-900">Leave Ledger Sync: </span>
              <span className="text-slate-700">{active.leaveBehavior}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 font-mono text-xs text-slate-600 tabular-nums">
              {active.auditOutput}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-900">Document Vault Security Partitions</div>
          <ul className="mt-3 space-y-2.5 text-xs text-slate-700">
            <li className="flex justify-between gap-2">
              <span className="font-medium text-slate-900">General (Offer, Handbook)</span>
              <span className="text-slate-500 text-right">Employee + HR</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="font-medium text-slate-900">Performance & PIPs</span>
              <span className="text-slate-500 text-right">Manager + HR</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="font-medium text-slate-900">Tax & Direct Deposit</span>
              <span className="text-slate-500 text-right">Payroll Admin</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="font-medium text-rose-700">Medical / ADA / Legal</span>
              <span className="text-rose-700 font-medium text-right">Restricted HR Only</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. HIRE-TO-RETIRE LIFECYCLE ORCHESTRATOR                                  */
/* -------------------------------------------------------------------------- */
export function LifecycleOrchestratorSim() {
  const [selectedEvent, setSelectedEvent] = useState<'hire' | 'transfer' | 'promotion' | 'review' | 'exit'>('exit');

  const events = {
    hire: {
      transition: 'Pre-Hire -> Active',
      triggers: [
        { system: 'Identity (Okta)', action: 'Flip staged account to Active at 00:01 local time; assign team Slack/Email groups.' },
        { system: 'Payroll Engine', action: 'Activate regular salary schedule and state/country tax withholding profile.' },
        { system: 'LMS & Benefits', action: 'Open 30-day benefits enrollment window; auto-enroll Security & Harassment training.' }
      ]
    },
    transfer: {
      transition: 'Active (Dept A) -> Active (Dept B)',
      triggers: [
        { system: 'Approval Routing', action: 'Re-route future PTO and expense approvals to new department manager on effective date.' },
        { system: 'Identity (Okta)', action: 'Revoke Dept A repo/folder access; provision Dept B RBAC security groups.' },
        { system: 'Finance / ERP', action: 'Switch salary & overhead allocation to new Cost Center starting on effective date.' }
      ]
    },
    promotion: {
      transition: 'Job Level L4 -> L5 + Merit Comp',
      triggers: [
        { system: 'Compensation', action: 'Create new effective-dated pay row; compute retro delta if backdated.' },
        { system: 'Directory & Org', action: 'Update public title and band; trigger congratulatory notification if enabled.' },
        { system: 'Equity / Cap Table', action: 'Push promotion grant recommendation event to Equity platform (Carta).' }
      ]
    },
    review: {
      transition: 'Performance Cycle Calibration',
      triggers: [
        { system: 'Cycle Snapshot', action: 'Lock manager-reviewer assignment at cycle launch to avoid mid-review transfer chaos.' },
        { system: 'Compensation Matrix', action: 'Map calibrated rating (e.g., Exceeds) to eligible merit % guideline range.' },
        { system: 'Document Vault', action: 'Archive signed final review PDF inside Manager + HR + Employee folder.' }
      ]
    },
    exit: {
      transition: 'Active -> Terminated (Involuntary / Voluntary)',
      triggers: [
        { system: 'Identity (Okta)', action: 'Immediate API kill-switch (<10s) for involuntary exit; 17:00 local day-of for voluntary.' },
        { system: 'Payroll Finalization', action: 'Freeze PTO accrual, compute statutory PTO payout, generate final off-cycle check.' },
        { system: 'Alumni Portal', action: 'Downgrade user login to personal email for view-only W-2 / payslip retrieval.' }
      ]
    }
  };

  const current = events[selectedEvent];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Sandbox: Lifecycle State Transitions & Downstream Triggers
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Select any Hire-to-Retire event to inspect the automated cross-system side effects a Product Owner must specify.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'hire', label: 'Day-1 Hire' },
            { id: 'transfer', label: 'Dept Transfer' },
            { id: 'promotion', label: 'Promotion' },
            { id: 'review', label: 'Perf Review' },
            { id: 'exit', label: 'Offboarding Exit' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedEvent(item.id as typeof selectedEvent)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedEvent === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 font-mono">
          <GitBranch className="w-4 h-4" />
          <span>State Transition: {current.transition}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {current.triggers.map((t) => (
            <div key={t.system} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs font-semibold text-slate-900">{t.system}</div>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t.action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. HRIS MODULES & SINGLE SOURCE OF TRUTH ARCHITECTURE EXPLORER            */
/* -------------------------------------------------------------------------- */
export function HrisArchitectureExplorer() {
  const [selectedModule, setSelectedModule] = useState<string>('core');

  const modules: Record<
    string,
    {
      name: string;
      role: string;
      ownership: string;
      inbound: string;
      outbound: string;
      protocol: string;
    }
  > = {
    core: {
      name: 'Core HR (System of Record)',
      role: 'Central Canonical Spine',
      ownership: 'Owns employee_id, legal profile, job_code, department, cost_center, manager_id, employment_status.',
      inbound: 'Hired candidate payload (from ATS); Finalized review rating (from Performance).',
      outbound: 'Emits employee.hired, job_changed, and terminated webhooks to all downstream systems.',
      protocol: 'REST API + Signed Webhooks (HMAC-SHA256)'
    },
    ats: {
      name: 'ATS (Recruitment)',
      role: 'Upstream Talent Feeder',
      ownership: 'Owns job requisitions, applicant pipeline, interview scorecards, and offer letters.',
      inbound: 'Open budgeted positions & department list (from Core HR).',
      outbound: 'Pushes candidate profile + signed offer details to Onboarding when offer = Accepted.',
      protocol: 'Real-time Webhook on Offer Signed'
    },
    onboarding: {
      name: 'Onboarding & Identity',
      role: 'Pre-Hire to Day-1 Orchestrator',
      ownership: 'Owns pre-boarding checklists, I-9/Work Auth tasks, and equipment requests.',
      inbound: 'Pre-Hire record from Core HR / ATS.',
      outbound: 'Triggers SCIM account provisioning in Okta/Entra ID and MDM laptop order tickets.',
      protocol: 'SCIM 2.0 + Jira/ServiceNow API'
    },
    time: {
      name: 'Time & Attendance',
      role: 'Operational Ledger',
      ownership: 'Owns shift schedules, daily clock punches, break rules, and leave/PTO balances.',
      inbound: 'Active status, location holiday calendar, work schedule, manager_id (from Core HR).',
      outbound: 'Sends locked approved hours, overtime (1.5x/2x), and unpaid leave deltas to Payroll.',
      protocol: 'Cutoff-Locked Batch Sync / Internal Event'
    },
    payroll: {
      name: 'Payroll Engine',
      role: 'Regulated Financial Settlement',
      ownership: 'Owns tax tables, garnishments, gross-to-net calculations, payslips, and ACH/SEPA files.',
      inbound: 'Base salary, home address, bank routing (Core HR) + Approved hours (Time) + Deductions (Benefits).',
      outbound: 'Posts journal entries (GL codes by cost center) to Finance ERP; publishes payslips to Employee Portal.',
      protocol: 'Strict Cutoff Snapshot + SFTP/Bank NACHA'
    },
    benefits: {
      name: 'Benefits & Insurance',
      role: 'Carrier Enrollment Hub',
      ownership: 'Owns medical/dental/401k plan elections, dependent data, and qualifying life events.',
      inbound: 'Hire, marriage/birth life events, salary tier, and termination dates from Core HR.',
      outbound: 'Sends payroll deduction amounts to Payroll and enrollment files to insurance carriers.',
      protocol: 'EDI 834 Scheduled Weekly/Daily Feed'
    },
    performance: {
      name: 'Performance & Comp',
      role: 'Talent & Calibration',
      ownership: 'Owns OKRs/goals, 360 feedback, review ratings, and merit/bonus worksheets.',
      inbound: 'Reporting hierarchy & job band from Core HR (read-only).',
      outbound: 'Writes approved rating and effective-dated merit raise back to Core HR Compensation.',
      protocol: 'REST API with Approval Gate'
    },
    lms: {
      name: 'Learning (LMS)',
      role: 'Compliance & Upskilling',
      ownership: 'Owns course completions, certifications, and renewal expiry dates.',
      inbound: 'Scoped profile: name, email, department, job_code, country (NO PII/salary).',
      outbound: 'Sends certification completion flags back to Core HR Compliance tab.',
      protocol: 'Scoped Webhook + SAML SSO'
    }
  };

  const active = modules[selectedModule];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="pb-5 border-b border-slate-200">
        <h3 className="text-base font-semibold text-slate-900">
          Interactive Architecture Explorer: HRIS Module Ecosystem & Data Contracts
        </h3>
        <p className="text-sm text-slate-600 mt-0.5">
          Click any HRIS module to inspect what data it owns, what it reads from Core HR, and its integration protocol.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {Object.entries(modules).map(([key, mod]) => {
            const isSelected = selectedModule === key;
            const isCore = key === 'core';
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedModule(key)}
                className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-700 border-blue-700 text-white shadow-sm'
                    : isCore
                    ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Database className={`w-4 h-4 ${isSelected || isCore ? 'text-blue-200' : 'text-slate-400'}`} />
                  <span className={`text-[11px] font-mono ${isSelected || isCore ? 'text-blue-100' : 'text-slate-500'}`}>
                    {isCore ? 'HUB' : 'MOD'}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-xs font-semibold leading-snug">{mod.name}</div>
                  <div className={`text-[11px] mt-1 ${isSelected || isCore ? 'text-blue-100' : 'text-slate-500'}`}>
                    {mod.role}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium text-blue-700">{active.role}</div>
            <h4 className="text-lg font-semibold text-slate-900 mt-1">{active.name}</h4>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-900">Data Ownership (Master)</dt>
                <dd className="text-slate-600 mt-0.5 leading-relaxed">{active.ownership}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-900">Inbound Data</dt>
                <dd className="text-slate-600 mt-0.5 leading-relaxed">{active.inbound}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-900">Outbound Events / Feeds</dt>
                <dd className="text-slate-600 mt-0.5 leading-relaxed">{active.outbound}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
            <span className="text-slate-500">Integration Pattern</span>
            <span className="font-mono font-medium text-slate-900">{active.protocol}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. PO BACKLOG PRIORITIZER LAB                                             */
/* -------------------------------------------------------------------------- */
export function BacklogPrioritizerLab() {
  const items = [
    {
      id: 'item-1',
      title: 'Statutory Paid Sick Leave Accrual Update (3 States)',
      requester: 'HR Legal & Compliance',
      deadline: 'Mandatory law takes effect in 60 days',
      recommended: 'Must Have (P0)',
      rationale: 'Legal non-compliance carries fines and employee lawsuits. Always P0 over UX polish.'
    },
    {
      id: 'item-2',
      title: 'Instant Okta Revocation Webhook on Involuntary Exit',
      requester: 'InfoSec / SOC2 Auditor',
      deadline: 'Audit finding remediation',
      recommended: 'Must Have (P0)',
      rationale: 'Orphaned accounts after termination are a critical enterprise security breach vector.'
    },
    {
      id: 'item-3',
      title: 'Manager Bulk Timesheet Approval View',
      requester: 'Store Operations',
      deadline: 'Saves 12 hrs/week across 80 managers',
      recommended: 'Should Have (P1)',
      rationale: 'High operational ROI and directly reduces payroll cutoff misses.'
    },
    {
      id: 'item-4',
      title: 'Custom Org Chart Color Themes & Slack Birthday Bot',
      requester: 'Sales / Marketing Demo',
      deadline: 'Nice-to-have differentiator',
      recommended: 'Could / Won’t Have (P3)',
      rationale: 'Cosmetic delighters never outrank compliance, security, or core workflow efficiency.'
    }
  ];

  const [selections, setSelections] = useState<Record<string, string>>({});
  const [showSolution, setShowSolution] = useState(false);

  const options = ['Must Have (P0)', 'Should Have (P1)', 'Could / Won’t Have (P3)'];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: HRIS Backlog Prioritization Exercise
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Assign MoSCoW priorities to 4 competing stakeholder requests, then reveal the Senior PO prioritization rationale.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSolution((prev) => !prev)}
          className="px-4 py-2 text-xs font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showSolution ? 'Hide PO Rationale' : 'Check Senior PO Rationale'}
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {items.map((item) => {
          const picked = selections[item.id];
          const isMatch = picked === item.recommended;
          return (
            <div key={item.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {item.requester} <span aria-hidden="true">·</span> {item.deadline}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg shrink-0">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelections((prev) => ({ ...prev, [item.id]: opt }))}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        picked === opt
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {showSolution && (
                <div className="mt-3 pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="text-slate-700">
                    <span className="font-semibold text-slate-900">Recommended: {item.recommended} — </span>
                    {item.rationale}
                  </div>
                  {picked && (
                    <span className={`font-semibold whitespace-nowrap ${isMatch ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {isMatch ? 'Matches PO Priority' : `You picked ${picked}`}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. PRACTICAL SCENARIO DECISION SIMULATOR                                  */
/* -------------------------------------------------------------------------- */
export function PracticalScenarioSimulator() {
  const scenarios = [
    {
      id: 'retro-pay',
      title: 'Scenario A: Retroactive Salary Raise Across Closed Pay Periods',
      prompt:
        'On May 20, the VP approves a 15% raise for an engineer effective April 1. Payroll already closed and paid April 15, April 30, and May 15. What should your HRIS do?',
      choices: [
        {
          id: 'a',
          label: 'Overwrite April salary and re-open closed April payroll runs to adjust numbers.',
          verdict: 'Anti-Pattern',
          tone: 'error',
          explanation:
            'Never mutate closed payroll runs or overwrite historical compensation rows—that corrupts tax filings (941/W-2) and breaks bank reconciliation.'
        },
        {
          id: 'b',
          label: 'Insert an effective-dated salary row (Apr 1), auto-calculate the prorated delta, and push a labeled "Retro Pay" item to the May 31 cycle.',
          verdict: 'Optimal PO Design',
          tone: 'nominal',
          explanation:
            'Preserves immutable payroll history, automates daily/pay-period proration math without Excel, and keeps employee payslips transparent.'
        },
        {
          id: 'c',
          label: 'Force HR to only allow future-dated raises starting June 1.',
          verdict: 'Poor Business Fit',
          tone: 'warning',
          explanation:
            'Backdated promotions are common in enterprise compensation cycles. Blocking them forces HR into off-system manual bonus workarounds.'
        }
      ]
    },
    {
      id: 'mid-review-transfer',
      title: 'Scenario B: Employee Changes Manager Mid-Performance Review',
      prompt:
        'Halfway through the 3-week annual appraisal window, an employee transfers from Manager A (who supervised them for 11 months) to Manager B (1 week). How should the HRIS route the review?',
      choices: [
        {
          id: 'a',
          label: 'Live-sync the review owner to Manager B immediately when the transfer saves.',
          verdict: 'Broken UX',
          tone: 'error',
          explanation:
            'Manager B has zero context on 11 months of performance and Manager A’s draft feedback could become inaccessible.'
        },
        {
          id: 'b',
          label: 'Snapshot reviewer ownership at cycle launch (with configurable "min days supervised" rule) and allow optional co-reviewer input from Manager B.',
          verdict: 'Optimal PO Design',
          tone: 'nominal',
          explanation:
            'Decouples active appraisal ownership from live org-chart transfers while enabling transparent collaboration between outgoing and incoming managers.'
        },
        {
          id: 'c',
          label: 'Delete the active appraisal and exempt the employee from this year’s cycle.',
          verdict: 'Unfair Outcome',
          tone: 'warning',
          explanation:
            'Exempting transferred employees unfairly blocks their annual merit raise and bonus eligibility.'
        }
      ]
    },
    {
      id: 'rehire',
      title: 'Scenario C: Rehiring a Former Employee After 14 Months',
      prompt:
        'A former Senior Designer who left 14 months ago accepts a new offer. How should Onboarding & Core HR model their record?',
      choices: [
        {
          id: 'a',
          label: 'Create a brand-new employee record with a new employee_id and personal email.',
          verdict: 'Data Integrity Bug',
          tone: 'error',
          explanation:
            'Creates duplicate SSN/National ID conflicts in tax reporting and wipes out prior performance/tenure visibility.'
        },
        {
          id: 'b',
          label: 'Match National ID/email to reactivate the existing Worker ID with a new Employment Assignment and apply configurable Tenure Bridging rules.',
          verdict: 'Optimal PO Design',
          tone: 'nominal',
          explanation:
            'Maintains one canonical person identity across employment stints while cleanly tracking distinct hire/exit dates and PTO seniority policies.'
        },
        {
          id: 'c',
          label: 'Un-delete their old termination record so it looks like they never left.',
          verdict: 'Compliance Violation',
          tone: 'warning',
          explanation:
            'Erasing the 14-month gap falsifies employment verification and breaks benefits/COBRA eligibility audits.'
        }
      ]
    }
  ];

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<Record<string, string>>({});

  const current = scenarios[activeScenarioIdx];
  const pickedId = selectedChoice[current.id];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Decision Lab: Solve Real HRIS PO Dilemmas
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Test your Product Owner judgment against real-world edge cases frequently asked in senior HR-Tech interviews.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {scenarios.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveScenarioIdx(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScenarioIdx === idx
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Case {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <h4 className="text-sm font-semibold text-slate-900">{current.title}</h4>
        <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{current.prompt}</p>

        <div className="mt-4 space-y-2.5">
          {current.choices.map((choice) => {
            const isPicked = pickedId === choice.id;
            const toneClass =
              choice.tone === 'nominal'
                ? 'border-emerald-300 bg-emerald-50/60'
                : choice.tone === 'warning'
                ? 'border-amber-300 bg-amber-50/60'
                : 'border-rose-300 bg-rose-50/60';
            const verdictColor =
              choice.tone === 'nominal'
                ? 'text-emerald-700'
                : choice.tone === 'warning'
                ? 'text-amber-700'
                : 'text-rose-700';

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => setSelectedChoice((prev) => ({ ...prev, [current.id]: choice.id }))}
                className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  isPicked ? toneClass : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm font-medium text-slate-900">{choice.label}</span>
                  {isPicked && (
                    <span className={`text-xs font-semibold whitespace-nowrap shrink-0 ${verdictColor}`}>
                      {choice.verdict}
                    </span>
                  )}
                </div>
                {isPicked && (
                  <p className="text-xs text-slate-700 mt-2 leading-relaxed">{choice.explanation}</p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. PLATFORM COMPARISON MATRIX                                             */
/* -------------------------------------------------------------------------- */
export function PlatformComparisonExplorer() {
  const [segmentFilter, setSegmentFilter] = useState<'all' | 'enterprise' | 'midmarket'>('all');

  const platforms = [
    {
      name: 'Workday HCM',
      segment: 'enterprise',
      targetSize: '1,500 – 100,000+ employees',
      architecture: 'In-memory Object Model & Business Process Framework (BPF)',
      strengths: 'Unified Core HR + Finance + Payroll; unmatched Position Management & real-time reporting.',
      poTradeoff: 'Zero raw code customization—POs configure complex BPF approval graphs and security groups; steep implementation cost.'
    },
    {
      name: 'SAP SuccessFactors',
      segment: 'enterprise',
      targetSize: '2,000 – 200,000+ global employees',
      architecture: 'Modular Cloud Suite (Employee Central Core) + ERP Sync',
      strengths: 'Deepest global localization (100+ countries) and seamless tie-in to SAP S/4HANA ERP.',
      poTradeoff: 'Different modules carry legacy UI patterns; POs spend significant time managing SAP Integration Suite & country XML rules.'
    },
    {
      name: 'BambooHR',
      segment: 'midmarket',
      targetSize: '50 – 1,000 employees',
      architecture: 'Employee-Centric Relational SaaS + App Marketplace',
      strengths: 'Fastest deployment (weeks), intuitive employee self-service, clean PTO & onboarding checklists.',
      poTradeoff: 'Limited Position Management budgeting and multi-entity global payroll complexity; relies on partner integrations at scale.'
    },
    {
      name: 'Zoho People',
      segment: 'midmarket',
      targetSize: '25 – 2,500 employees',
      architecture: 'Low-Code Form, Blueprint & Workflow Engine',
      strengths: 'Highly customizable forms/approvals, strong shift/attendance tracking, cost-effective suite bundle.',
      poTradeoff: 'Requires disciplined internal governance so custom forms don’t turn into messy, unmaintainable schemas.'
    }
  ];

  const visible = platforms.filter((p) => segmentFilter === 'all' || p.segment === segmentFilter);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Matrix: Enterprise vs Mid-Market HRIS Platforms
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Filter platforms by company segment to compare architectural models and Product Owner trade-offs.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'all', label: 'All Platforms' },
            { id: 'enterprise', label: 'Enterprise' },
            { id: 'midmarket', label: 'SMB / Mid-Market' }
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSegmentFilter(btn.id as typeof segmentFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                segmentFilter === btn.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((platform) => (
          <div key={platform.name} className="p-5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-semibold text-slate-900">{platform.name}</h4>
              <span className="text-xs font-mono text-slate-500 tabular-nums">{platform.targetSize}</span>
            </div>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-900">Core Architecture</dt>
                <dd className="text-slate-600 mt-0.5">{platform.architecture}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-900">Where It Wins</dt>
                <dd className="text-slate-600 mt-0.5">{platform.strengths}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-blue-800">Product Owner Trade-Off</dt>
                <dd className="text-slate-700 mt-0.5">{platform.poTradeoff}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ModuleSimulation({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case 'employee-profiles':
      return <EmployeeProfileExplorer />;
    case 'employee-onboarding':
      return <OnboardingPipelineSim />;
    case 'employee-records':
      return <RecordsPayrollCutoffSim />;
    case 'lifecycle-management':
      return <LifecycleOrchestratorSim />;
    case 'hris-modules':
      return <HrisArchitectureExplorer />;
    case 'po-responsibilities':
      return <BacklogPrioritizerLab />;
    case 'practical-scenarios':
      return <PracticalScenarioSimulator />;
    case 'tools-and-examples':
      return <PlatformComparisonExplorer />;
    default:
      return null;
  }
}
