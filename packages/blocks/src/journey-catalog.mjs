// A workflow family and its five separately installable stages. Evidence and execution stay with the caller.
/** @type {[string, string, [string,string,string,string,string,string][]][]} */
const families = [
  [
    'Service journeys',
    'Discover and scope',
    [
      ['consultation', 'Consultation', 'Project fit', 'Discovery brief', 'Scope confirmed', 'Engagement outline'],
      [
        'implementation',
        'Implementation',
        'Delivery plan',
        'Implementation brief',
        'Acceptance check',
        'Delivery package',
      ],
      ['design-review', 'Design review', 'Review depth', 'Review request', 'Design disposition', 'Annotated decision'],
      ['migration', 'Migration', 'Migration path', 'Migration details', 'Readiness check', 'Cutover record'],
      ['training', 'Training', 'Learning path', 'Training request', 'Skills check', 'Operator playbook'],
      ['research', 'Research', 'Research method', 'Research brief', 'Evidence review', 'Findings package'],
    ],
  ],
  [
    'Customer journeys',
    'Request and support',
    [
      [
        'support-request',
        'Service support',
        'Support routes',
        'Issue details',
        'Repair verification',
        'Resolution note',
      ],
      ['booking', 'Appointment', 'Session formats', 'Booking request', 'Schedule review', 'Appointment reference'],
      ['returns', 'Returns', 'Return options', 'Return request', 'Item review', 'Return instructions'],
      ['subscription', 'Subscription', 'Change options', 'Plan change details', 'Change review', 'Subscription record'],
      [
        'access-request',
        'Access request',
        'Access tiers',
        'Access justification',
        'Authorization evidence',
        'Access instructions',
      ],
      [
        'accommodations',
        'Accommodation',
        'Assistance routes',
        'Assistance request',
        'Arrangement review',
        'Access plan',
      ],
    ],
  ],
  [
    'Account journeys',
    'Start and manage',
    [
      ['workspace-setup', 'Workspace setup', 'Setup paths', 'Setup brief', 'Readiness review', 'Workspace runbook'],
      [
        'membership',
        'Membership',
        'Membership options',
        'Application details',
        'Eligibility review',
        'Member welcome pack',
      ],
      ['partner', 'Partner onboarding', 'Partner routes', 'Partner application', 'Partner review', 'Integration brief'],
      ['vendor', 'Vendor onboarding', 'Vendor routes', 'Supplier brief', 'Supplier review', 'Vendor packet'],
      [
        'seat-change',
        'Seat management',
        'Seat options',
        'Seat adjustment details',
        'Seat review',
        'Entitlement record',
      ],
      ['offboarding', 'Offboarding', 'Exit paths', 'Closure request', 'Closure review', 'Export and closure note'],
    ],
  ],
  [
    'Delivery journeys',
    'Review and ship',
    [
      [
        'content',
        'Content delivery',
        'Content formats',
        'Editorial brief',
        'Editorial approvals',
        'Publication packet',
      ],
      ['assets', 'Asset delivery', 'Asset formats', 'Asset request', 'Asset verification', 'Asset manifest'],
      ['releases', 'Software release', 'Release tracks', 'Release request', 'Release gates', 'Release notes'],
      [
        'procurement',
        'Procurement',
        'Sourcing routes',
        'Purchase request',
        'Purchase review',
        'Receiving instructions',
      ],
      ['fieldwork', 'Field work', 'Dispatch choices', 'Dispatch brief', 'Field verification', 'Work completion packet'],
      ['fulfillment', 'Fulfillment', 'Fulfillment paths', 'Dispatch request', 'Pack review', 'Delivery information'],
    ],
  ],
  [
    'Records journeys',
    'Keep and transfer',
    [
      [
        'document-request',
        'Document request',
        'Retrieval routes',
        'Document request details',
        'Release review',
        'Retrieval information',
      ],
      [
        'correction',
        'Record correction',
        'Correction options',
        'Correction details',
        'Amendment review',
        'Correction notice',
      ],
      [
        'records-transfer',
        'Records transfer',
        'Transfer paths',
        'Transfer request',
        'Destination review',
        'Transfer receipt',
      ],
      ['renewal', 'Renewal', 'Renewal paths', 'Renewal request', 'Renewal review', 'Renewal summary'],
      ['archive', 'Archiving', 'Retention routes', 'Archive request', 'Disposition review', 'Archive register'],
      ['feedback', 'Feedback', 'Feedback routes', 'Feedback details', 'Response review', 'Follow-up note'],
    ],
  ],
];
const modes = [
  ['choose', 'Compare what is included and choose a route with a named next step.'],
  ['request', 'Prepare a labeled request. The host owns any form submission.'],
  ['track', 'Read the current step, completed work and next milestone.'],
  ['review', 'Check supplied answers and evidence, with edit links where the host provides them.'],
  ['handoff', 'Send the next operator to the right outputs, owner and follow-up route.'],
];
export const journeyBlocks = families.flatMap(([category, group, subjects]) =>
  subjects.flatMap(([id, subject, chooser, request, review, handoff]) =>
    [chooser, request, 'Progress log', review, handoff].map((label, index) => {
      const [layout, intent] = modes[index];
      return {
        slug: `journey-${id}-${layout}`,
        category,
        group,
        subject,
        id,
        title: `${subject} / ${label}`,
        description: `${subject}: ${intent}`,
        input: 'Caller-owned choices, fields, progress, review answers or output links',
        kind: 'JourneyBlock',
        layout,
      };
    }),
  ),
);
if (journeyBlocks.length !== 150 || new Set(journeyBlocks.map((entry) => entry.slug)).size !== 150)
  throw Error('Expected 150 distinct journey arrangements.');
