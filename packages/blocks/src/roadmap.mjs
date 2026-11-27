// The records describe tasks, not new primitive exports. Inline synthetic values
// are used only for documentation previews and are excluded from registry items.
const groups = [
  [
    'Application shells',
    String.raw`
operations-shell|Operations shell|N|Orient an operator across incident, service and queue views.|Health~/blocks/service-health/~Current service checks;Incidents~/blocks/incident-updates/~Recent changes
split-inspector|Split inspector|F|Expose the selected record beside its owning workspace.|Selected record~build-184;Owning scope~Release staging;View~Read-only inspector
workspace-resume|Workspace resume checklist|C|Review a handoff before resuming a shared workspace.|done~Read the handoff;open~Confirm the working context;locked~Request write access from the owner
workspace-handoff|Workspace handoff|Q|Review unresolved work before transferring the workspace.|waiting~Review notes~The next operator still needs a summary.;ready~Build artifacts~Local verification output is available.
workspace-activity|Workspace activity|H|Review an ordered history of workspace changes.|complete~Workspace opened~Read-only mode established.;active~Review started~The operator is checking the change set.
workspace-layout-review|Workspace layout review|X|Inspect proposed pane changes without rewriting the application shell.|remove~Inspector: always visible;add~Inspector: shown when a record is selected
workspace-ownership|Workspace ownership|R|Find the team assigned to each shared workspace.|Workspace~Owner~Mode;Design lab~Interface team~Shared;Monitoring~Operations~Read only
workspace-readiness|Workspace readiness|T|Review completion of independent workspace setup tasks.|Dependency review~3~4~checks;Fixture refresh~null~2~datasets
workspace-switch-plan|Workspace switch plan|D|Review a destination and handoff note before leaving the current workspace.|workspace~Destination workspace~required;handoff~Handoff note~optional
`,
  ],
  [
    'AI & agents',
    String.raw`
ai-conversation-outline|AI conversation outline|H|Review message turns and manual handoffs without connecting a model.|complete~User supplied context~The requested task is scoped.;active~Assistant draft prepared~A reviewer has not accepted it.
multi-agent-workspace|Multi-agent workspace|R|Inspect each caller-supplied worker assignment and status.|Worker~Assignment~State;Coordinator~Review scope~Ready;Writer~Prepare draft~Waiting
tool-execution-inspector|Tool execution inspector|F|Read recorded tool metadata without running a tool.|Tool~read_document;Result~Unavailable;Owner~Host integration
agent-approval-checklist|Agent approval checklist|C|Check prerequisites prior to a real authorization in the host.|done~Read proposed action;open~Verify destination and scope;locked~Obtain explicit owner approval
prompt-playground|Prompt playground|D|Draft and review prompt text locally without inference or submission.|task~Task instruction~required;format~Expected output~optional
model-comparison|Model comparison|R|Compare caller-verified capabilities before selecting a model.|Model~Context~Structured output;Model A~64k~Supported;Model B~128k~Not verified
token-budget-meter|Token budget meter|T|See units used against the supplied context budget.|Input context~48000~128000~tokens;Tool output~null~128000~tokens
evaluation-scoreboard|Evaluation scoreboard|M|Compare scores from caller-owned evaluations and retain missing runs.|points;Grounded answers~82;Formatting~96;Held-out set~null
agent-configuration-diff|Agent configuration diff|X|Inspect configuration changes before applying them elsewhere.|remove~Approval required: false;add~Approval required: true;context~No model or provider is selected
`,
  ],
  [
    'Infrastructure & DevOps',
    String.raw`
server-capacity|Server capacity|T|Inspect resource use against measured limits.|Web CPU~3~8~cores;Worker memory~12~16~GiB
container-inventory|Container inventory|R|Find running images and their restart status.|Container~Image~Restart count;web-a~web health snapshot~0;queue-a~worker snapshot~2
cluster-rollout|Cluster rollout|H|Read recorded rollout checkpoints and observe which one is pending.|complete~Replica update started~Two replicas scheduled.;pending~Health confirmed~Await caller observation.
deployment-verification|Deployment verification|C|Verify build, preview and rollback readiness before a deployment.|done~Review build artifact;open~Check preview route;open~Confirm rollback artifact
network-monitoring|Network monitoring|M|Compare observed packet loss across links.|percent;Primary link~0;Backup link~0.5;Isolated link~null
database-snapshot|Database snapshot|F|Read a backup snapshot without connecting to the database.|Latest backup~Snapshot 332;Restore proof~Not supplied;Replication~Read-only status
incident-handoff|Incident handoff|D|Collect a summary for a private on-call handoff, without sending it.|symptom~Observed symptom~required;mitigation~Attempted mitigation~optional
configuration-drift|Configuration drift|X|Inspect configuration drift without applying the change.|remove~replicas: 2;add~replicas: 3;context~environment: staging
job-scheduler-review|Job scheduler review|Q|Review scheduled jobs and reasons for held runs.|ready~Daily housekeeping~Last success recorded by the caller.;blocked~Billing rollup~No input dataset is available.
`,
  ],
  [
    'Dashboards & analytics',
    String.raw`
conversion-funnel|Conversion funnel|M|Compare counts across ordered conversion stages.|people;Landing~192;Started~38;Completed~12
segment-breakdown|Segment breakdown|R|Find segments by campaign and compare observed totals.|Segment~Campaign~Users;Direct~Returning~61;Search~Discovery~82
report-navigation|Report navigation|N|Navigate to summary, comparison and quality reports.|KPI comparison~/blocks/kpi-comparison/~Period measurements;Data quality~/blocks/data-quality/~Validation findings
report-review-gate|Report review gate|C|Confirm sources and denominators before sharing a report.|done~Confirm reporting period;open~Review denominator;open~Check missing observations
metric-definition|Metric definition|F|Read a metric's denominator and source before comparing it.|Metric~Activation rate;Denominator~Unique eligible sessions;Source~Caller snapshot
data-refresh-timeline|Data refresh timeline|H|Review completed and pending dashboard refresh milestones.|complete~Import finished~Records received.;pending~Quality checks~Latest validation not reported.
report-period-draft|Report period draft|D|Review labels for a reporting period without running a query.|period~Period label~required;comparison~Comparison period~optional
threshold-review|Threshold review|Q|Inspect threshold warnings without dismissing them.|waiting~Above target~Current lag exceeded the supplied threshold.;blocked~No baseline~A comparison source is missing.
metric-policy-diff|Metric policy diff|X|Compare changes to reporting policy and rounding.|remove~Rounding: whole percent;add~Rounding: one decimal place;context~Null values are excluded
`,
  ],
  [
    'Developer tools',
    String.raw`
repository-change-summary|Repository change summary|X|Review a supplied code change and its context without editing files.|context~src/features/status.astro;remove~label: Pending;add~label: Awaiting review
build-job-progress|Build job progress|T|Track reported verification tasks without triggering a build.|Type checks~42~42~files;Bundle assets~7~12~assets
api-response-inspector|API response inspector|F|Inspect a sanitized response summary without making an API call.|Method~GET;Path~/example/services;Result~HTTP 200 fixture
request-draft|Request draft|D|Review a proposed request's resource and purpose without dispatching it.|resource~Resource path~required;purpose~Request purpose~optional
test-failure-review|Test failure review|Q|Open evidence for failing test cases without rerunning them.|blocked~Narrow layout~The fixture needs a narrower content region.;ready~Keyboard smoke~Verified in the sampled browser.
release-checklist|Release checklist|C|Prepare a local release checklist without publishing.|done~Verify package contents;open~Review package notes;locked~Get publish approval
development-links|Development links|N|Give operators quick access to development reference material.|Command reference~/blocks/developer-commands/~Keyboard shortcuts;Design tokens~/design-system/~Canonical specimens
package-versions|Package versions|R|Compare package versions and known compatibility notes.|Package~Version~Notes;Astro~7.4.13~Fixture build;Tailwind~4.3.5~Fixture styles
workspace-changes|Workspace changes timeline|H|Review source checkpoints without changing or pushing the repository.|complete~Baseline captured~Working tree recorded.;pending~Review planned~No commit is made here.
`,
  ],
  [
    'Navigation',
    String.raw`
documentation-navigation|Documentation navigation|N|Expose documentation sections and a named current location.|Design system~/design-system/~Foundations;Blocks~/blocks/~Compositions
breadcrumbs-review|Breadcrumbs review|N|Display parent and current routes with a compact reading order.|Home~/~Start page;Resources~/blocks/resource-index/~Current path
recent-destinations|Recent destinations|H|Read recently visited locations from a caller-owned trail.|complete~Design system visited~Palette notes were opened.;complete~Block library visited~The operator opened the catalog.
destination-health|Destination health|R|Filter internal destination records by readiness.|Destination~Type~State;Design guide~Reference~Ready;Archive~Legacy~Pending
navigation-audit|Navigation audit|C|Check route labels, current state and mobile access before release.|done~Use distinct link names;open~Check current route at 320px;open~Review focus order
quick-route-reference|Quick route reference|F|Read the canonical route and breadcrumb labels for an entry point.|Canonical route~/blocks/;Current label~Blocks;Parent label~Home
navigation-restructure|Navigation restructure|X|Compare planned link placement without altering a routing table.|remove~Resources under Settings;add~Resources in primary navigation
destination-handoff|Destination handoff|D|Review an internal destination request before a teammate implements it.|label~Link label~required;path~Target route~required
route-exception-review|Route exception review|Q|Inspect route exceptions and their rationale.|waiting~External documentation~Confirm the destination before adding it.;blocked~Unknown path~The caller has not assigned a route.
`,
  ],
  [
    'Authentication',
    String.raw`
sign-in-guidance|Sign-in guidance|N|Link to host-owned access guidance without collecting credentials.|Session access~/blocks/session-access/~Host entry point;Access review~/blocks/access-review/~Policy example
session-state-inspector|Session state inspector|F|Display safe session metadata, never tokens, passwords or secrets.|Status~Signed out;Access scope~Public preview;Credential data~Not accepted
account-recovery-review|Account recovery review|C|Review offline recovery steps without collecting codes or changing access.|done~Read account guidance;open~Verify the recovery channel in the host;locked~Use only host-provided recovery controls
device-session-history|Device session history|H|Review caller-supplied session events without revoking or issuing a session.|complete~Browser session ended~Recorded by the caller.;active~Device review opened~Manual review pending.
provider-status|Provider status|R|Filter identity providers by availability without contacting them.|Provider~Mode~Availability;Work identity~SSO~Fixture ready;Personal access~External~Not checked
access-issue-draft|Access issue draft|D|Review a non-secret description of an access issue before contacting support.|issue~Non-secret issue summary~required;reference~Support case reference~optional
authentication-policy-diff|Authentication policy diff|X|Inspect proposed session policy changes as read-only text.|remove~Idle timeout: 60 minutes;add~Idle timeout: 30 minutes;context~Policy review only
session-readiness|Session readiness|Q|Inspect session requirements and caller-supplied status.|waiting~Reauthentication~Complete in the host product.;ready~Provider guidance~Link supplied by the host.
account-setup-progress|Account setup progress|T|Show reported completion of onboarding without creating an account.|Access checklist~2~4~steps;Recovery readiness~null~3~steps
`,
  ],
  [
    'Settings & administration',
    String.raw`
configuration-editor-draft|Configuration editor draft|D|Review a non-secret setting name and proposed value without saving it.|setting~Setting name~required;value~Proposed non-secret value~required
team-members-directory|Team member directory|R|Find caller-listed teammates by responsibility and status.|Member~Role~Status;Alex~Reviewer~Active;Taylor~Observer~Invited
settings-defaults|Settings defaults|F|Read current and recommended settings without changing them.|Density~Standard;Default theme~Dark;Persistence~Host controlled
settings-change-diff|Settings change diff|X|Compare prior and proposed defaults in a transparent record.|remove~theme: dark;add~theme: nord;context~density: standard
admin-audit-history|Admin audit history|H|Read recorded administrative changes with their stated status.|complete~Settings reviewed~The caller confirmed the previous configuration.;pending~Access follow-up~Evidence not yet supplied.
onboarding-admin-checklist|Admin onboarding checklist|C|Review prerequisites before inviting or configuring teammates.|done~Select workspace owner;open~Verify roles;locked~Confirm invitation authority
settings-nav|Settings navigation|N|Organize settings, member records and access references.|Current settings~/blocks/settings-review/~Review state;Team members~/blocks/team-members-directory/~Read directory
administration-readiness|Administration readiness|T|Review completion of configuration and membership checks.|Workspace defaults~4~5~checks;Membership review~1~3~groups
permission-change-review|Permission change review|Q|Inspect proposed administrative changes without granting access.|waiting~Viewer access request~Confirm scope and approved owner.;blocked~Missing reviewer~Do not apply until reviewed.
`,
  ],
  [
    'Data management',
    String.raw`
schema-inspector|Schema inspector|R|Filter field definitions, types and nullability.|Field~Type~Nullable;customer_id~text~No;last_active~timestamp~Yes
data-import-intake|Data import intake|D|Review a dataset name and intended schema without uploading a file.|dataset~Dataset label~required;schema~Expected schema~required
import-batch-progress|Import batch progress|T|Read processed records and whether a denominator is known.|Contacts~60~100~rows;Notes~null~40~rows
dataset-lineage|Dataset lineage|H|Review ingestion and transformation checkpoints for one dataset.|complete~Source received~Fixture source imported.;active~Validation pending~Final mapping not supplied.
schema-change-review|Schema change review|X|Read changes to a schema without applying a migration.|context~table: customer_events;remove~date: text;add~date: timestamp
data-retention-review|Data retention review|Q|Inspect dataset retention exceptions without deleting records.|waiting~Events sample~Confirm the retention owner.;blocked~Legacy archive~No policy attestation is recorded.
data-export-checklist|Data export checklist|C|Prepare redaction, field selection and confirmation before exporting.|done~Confirm source ownership;open~Review included fields;locked~Approve external delivery
dataset-provenance|Dataset provenance|F|Display a dataset's owner, collection date and limitations.|Owner~Data operations;Source~Synthetic snapshot;Coverage~One reporting period
data-coverage|Data coverage|M|Compare populated field counts and retain absent observations.|fields;Customer profile~48;Usage facts~31;Consent facts~null
`,
  ],
  [
    'Marketing & websites',
    String.raw`
website-sections|Website sections|N|Connect visitors to approved sections with descriptive links.|Release highlights~/blocks/release-highlights/~Product updates;Design system~/design-system/~Interface principles
offer-facts|Offer facts|F|Present a concise offer summary without invented pricing or promises.|Work~Workflow audit;Delivery~Proposal after discovery;Pricing~Quoted by the provider
portfolio-directory|Portfolio directory|R|Browse a caller-curated portfolio by type and evidence.|Project~Work~Evidence;Field notes~Operations research~Demo;Portal~Interface system~Case summary
website-launch-checklist|Website launch checklist|C|Check metadata, navigation and forms before a site launch.|done~Check page titles;open~Confirm mobile nav;locked~Approve publishing
campaign-brief|Campaign brief|D|Review a campaign objective and audience without publishing ads.|objective~Campaign objective~required;audience~Intended audience~optional
editorial-review|Editorial review|Q|Inspect draft content and its publication readiness without sending it.|waiting~Case study~Await permission to use a real claim.;ready~Product notes~Fixture copy is reviewed.
content-schedule|Content schedule|H|Show approved milestones and outstanding editorial dates.|complete~Topic selected~The team selected documentation.;pending~Publication date~Not yet approved.
engagement-comparison|Engagement comparison|M|Compare separately observed engagement metrics with one unit.|visits;Release notes~320;Documentation~481;Landing page~null
landing-copy-diff|Landing copy diff|X|Review proposed copy changes without editing a live page.|remove~Automate every workflow;add~Automate repeatable work with review;context~Draft copy only
`,
  ],
  [
    'Commerce & billing',
    String.raw`
invoice-register|Invoice register|R|Find invoices by reference, state and caller-supplied amount.|Invoice~State~Amount;INV-003~Awaiting payment~240 USD;INV-004~Paid~180 USD
invoice-detail|Invoice detail|F|Show the supplied invoice total and status without requesting payment.|Reference~INV-003;Total~240 USD;Settlement~Awaiting payment
renewal-timeline|Renewal timeline|H|Read the recorded subscription renewal sequence and pending dates.|complete~Current term began~Plan billed monthly in the example.;pending~Renewal decision~Owner approval is not recorded.
checkout-readiness|Checkout readiness|C|Review order, delivery and approved price before checkout elsewhere.|done~Confirm order items;open~Verify delivery;locked~Approve charge in merchant checkout
refund-review|Refund review|Q|Inspect stated refund reasons without authorizing any payment.|waiting~Duplicate order~Check the original invoice in the merchant system.;blocked~No receipt~A reference number is required.
quote-draft|Quote draft|D|Stage scope and offer notes locally without submitting a quote.|scope~Work scope~required;delivery~Delivery estimate~optional
billing-status-progress|Billing status progress|T|Track caller-reported reconciliation rather than executing charges.|Invoices reconciled~4~6~invoices;Refunds reviewed~null~2~requests
pricing-change-review|Pricing change review|X|Inspect a proposed price change without updating a plan.|remove~Support: 50 USD per month;add~Support: 60 USD per month;context~No plan change applied
billing-entrypoints|Billing entrypoints|N|Navigate to readable billing records without linking to payment actions.|Invoice register~/blocks/invoice-register/~View records;Billing spend~/blocks/billing-spend/~Compare reported totals
`,
  ],
  [
    'Communication',
    String.raw`
conversation-history|Conversation history|H|Review an ordered communication record supplied by the caller.|complete~Meeting summary received~Fixture message delivered to a local record.;active~Follow-up requested~A response has not been entered.
contact-directory|Contact directory|R|Filter caller-owned contact records by role and channel.|Name~Responsibility~Channel;Alex~Project owner~Workspace;Taylor~Support~Email
reply-draft|Reply draft|D|Review a draft subject and reply without sending anything.|subject~Subject~required;reply~Reply text~required
communications-checklist|Communications checklist|C|Confirm audience, wording and attachments before external messaging.|done~Review content;open~Verify recipients;locked~Get approval before sending
thread-index|Thread index|N|Navigate conversation summaries and the triage view.|Message triage~/blocks/message-triage/~Read triage states;Conversation history~/blocks/conversation-history/~See timeline
delivery-summary|Delivery summary|F|Read supplied message delivery evidence without implying delivery.|Channel~Workspace;Last status~Accepted, not delivered;Record~Fixture only
reply-change-review|Reply change review|X|Compare proposed wording changes before sharing a reply.|remove~We can finish today;add~We will confirm a realistic date;context~Not sent
support-queue-progress|Support queue progress|T|Read response coverage, not a claim about live support activity.|Cases reviewed~6~8~cases;Awaiting customer reply~null~3~cases
communication-volume|Communication volume|M|Compare reported inbound volumes and missing reporting periods.|messages;Monday~18;Tuesday~0;Wednesday~null
`,
  ],
  [
    'Scheduling & productivity',
    String.raw`
meeting-prep|Meeting preparation|C|Prepare agendas, participants and access before a meeting.|done~Draft the agenda;open~Confirm participants;locked~Create invites in the host calendar
meeting-brief|Meeting brief|F|Read meeting purpose, timing and owner as supplied.|Purpose~Project review;Time zone~UTC;Owner~Project team
availability-review|Availability review|R|Filter candidate windows without claiming they were booked.|Window~Time zone~Availability;Tuesday 10:00~UTC~Tentative;Thursday 12:00~UTC~Not checked
schedule-change-diff|Schedule change diff|X|Compare proposed schedule updates without editing a calendar.|remove~Review: Tuesday morning;add~Review: Thursday afternoon;context~Pending approval
agenda-draft|Agenda draft|D|Review a proposed agenda item and outcome without sending an invite.|topic~Agenda topic~required;outcome~Desired outcome~optional
task-progress|Task progress|T|Review reported milestone completion independently of scheduling.|Draft review~2~3~items;Evidence collection~5~5~items
agenda-navigation|Agenda navigation|N|Connect agenda, task progress and availability views.|Agenda~/blocks/schedule-agenda/~Dated events;Task progress~/blocks/task-progress/~Caller-owned progress
handoff-review-queue|Handoff review queue|Q|Inspect assignee handoffs or missing prerequisites.|waiting~Review test result~Assign the next owner.;blocked~Schedule rollout~No approved date.
focus-time-comparison|Focus time comparison|M|Compare recorded focus hours across periods with a clear unit.|hours;Week A~8;Week B~6.5;Week C~null
`,
  ],
  [
    'Security & governance',
    String.raw`
permission-matrix-review|Permission matrix review|R|Find permissions by resource and approved scope, without making changes.|Role~Resource~Approval;Analyst~Quarterly reports~Read only;Operator~Production view~Pending
policy-exception-queue|Policy exception queue|Q|Review owners and outstanding reasons for policy exceptions.|waiting~Temporary read exception~Confirm end date and policy owner.;blocked~Non-expiring grant~A reviewed duration is missing.
audit-events|Audit events|H|Read timestamps and evidence of caller-recorded actions.|complete~Review record created~Fixture event stored.;pending~Owner attestation~Approval has not been recorded.
governance-checklist|Governance checklist|C|Check reviewer independence and an audit record before approval.|done~Identify governing policy;open~Record a neutral reviewer;locked~Obtain authorized sign-off
classification-reference|Classification reference|F|Read data-handling rules without showing actual sensitive data.|Class~Internal;Storage~Owner-approved repository;External sharing~Requires approval
control-change-diff|Control change diff|X|Inspect changes to a preventive control without changing access.|remove~Review interval: yearly;add~Review interval: quarterly;context~No policy was applied
exception-draft|Exception draft|D|Review a non-secret policy exception rationale and documented expiry.|reason~Non-secret reason~required;expiry~Proposed expiry~required
audit-coverage|Audit coverage|T|Show documented review progress and item counts.|Reviewed controls~14~20~controls;Owner attestations~null~3~attestations
governance-navigation|Governance navigation|N|Route operators to policy review, audit and safe reference views.|Access review~/blocks/access-review/~Inspect records;Audit events~/blocks/audit-events/~Review evidence
`,
  ],
  [
    'System & feedback',
    String.raw`
diagnostics-summary|Diagnostics summary|F|Show the observed runtime and limits instead of claiming live health.|Environment~Fixture;Build~Static output;Telemetry~Not attached
feedback-draft|Feedback draft|D|Review local feedback and a reproduction context without transmitting it.|summary~Issue summary~required;environment~Observed environment~optional
feedback-queue|Feedback queue|Q|Review status notes for reports waiting on evidence.|waiting~Focus restoration~Reproduction steps requested.;ready~Copy change~Confirmed in fixture.
service-state-diff|Service state diff|X|Compare caller-provided snapshots of system state.|context~Service: worker;remove~Health: degraded;add~Health: recovering
recovery-checklist|Recovery checklist|C|Track recovery prerequisites without executing any remedies.|done~Record observed symptom;open~Check independent evidence;locked~Verify follow-up owner
background-task-progress|Background task progress|T|Display recorded completion of background operations.|Document index~75~120~records;Snapshot export~null~40~files
system-status-index|System status index|N|Navigate incident, health and diagnostics views without masking stale data.|Service health~/blocks/service-health/~Caller snapshot;Incident updates~/blocks/incident-updates/~Recorded timeline
feedback-records|Feedback records|R|Filter tracked feedback by area and triage status.|Reference~Area~Triage;FB-018~Navigation~Review;FB-019~Labels~Accepted
availability-trend|Availability trend|M|Compare supplied availability by period without hiding missing data.|percent;Period A~99.9;Period B~97.8;Period C~null
`,
  ],
];

const patterns = {
  F: ['Facts', 'facts'],
  R: ['Records', 'columns and rows'],
  Q: ['Queue', 'items'],
  H: ['History', 'events'],
  N: ['Nav', 'destinations'],
  M: ['Measure', 'observations and unit'],
  C: ['Checklist', 'steps'],
  D: ['Draft', 'fields'],
  T: ['Transfers', 'operations'],
  X: ['Changes', 'lines'],
};

const numeric = (value) => (value === 'null' ? null : Number(value));
export function decodeExample(kind, raw) {
  const rows = raw.split(';').map((row) => row.split('~'));
  switch (kind) {
    case 'Facts':
      return { facts: rows.map(([key, value]) => ({ key, value })) };
    case 'Records': {
      const [head, ...values] = rows;
      return {
        columns: head.map((label, i) => ({ key: 'col' + i, label })),
        rows: values.map((cells, i) => ({
          id: 'row' + i,
          cells: Object.fromEntries(cells.map((v, j) => ['col' + j, v])),
        })),
      };
    }
    case 'Queue':
      return { items: rows.map(([state, label, detail]) => ({ state, label, detail })) };
    case 'History':
      return {
        events: rows.map(([state, title, detail], i) => ({ state, title, detail, date: '2026-11-' + String(26 + i) })),
      };
    case 'Nav':
      return { destinations: rows.map(([label, href, note]) => ({ label, href, note })) };
    case 'Measure': {
      const [[unit], ...values] = rows;
      return { unit, observations: values.map(([label, value]) => ({ label, value: numeric(value) })) };
    }
    case 'Checklist':
      return { steps: rows.map(([state, label]) => ({ label, done: state === 'done', locked: state === 'locked' })) };
    case 'Draft':
      return { fields: rows.map(([name, label, required]) => ({ name, label, required: required === 'required' })) };
    case 'Transfers':
      return {
        operations: rows.map(([label, done, total, unit]) => ({
          label,
          done: numeric(done),
          total: Number(total),
          unit,
        })),
      };
    case 'Changes':
      return { lines: rows.map(([kind, text], i) => ({ kind, text, number: i + 1 })) };
    default:
      throw Error('Unknown block kind ' + kind);
  }
}

export const roadmap = groups.flatMap(([category, source]) =>
  source
    .trim()
    .split('\n')
    .map((line) => {
      const [slug, title, key, description, raw, ...extra] = line.split('|');
      const selected = patterns[key];
      if (extra.length || !selected || !slug || !title || !description || !raw)
        throw Error('Invalid roadmap row ' + line);
      const [kind, input] = selected;
      return { slug, category, title, description, kind, input, raw };
    }),
);
