export default [
  {
    slug: 'architecture-delta-ledger',
    title: 'Architecture delta',
    summary: 'Compare two square topology snapshots with an explicit change ledger.',
    fixture: {
      before: {
        nodes: [
          { id: 'api', label: 'Webhook API' },
          { id: 'jobs', label: 'Inline jobs' },
        ],
        edges: [{ from: 'api', to: 'jobs', label: 'Sync' }],
      },
      after: {
        nodes: [
          { id: 'api', label: 'Webhook API' },
          { id: 'queue', label: 'Event queue' },
        ],
        edges: [{ from: 'api', to: 'queue', label: 'Async' }],
      },
      changes: [
        { kind: 'added', subject: 'Event queue', detail: 'Takes ownership of retries.' },
        { kind: 'changed', subject: 'Webhook API', detail: 'Acknowledges accepted events immediately.' },
        { kind: 'removed', subject: 'Inline jobs', detail: 'Requests no longer wait for processing.' },
      ],
    },
  },
  {
    slug: 'it-current-state-map',
    title: 'IT current state',
    summary: 'Map existing infrastructure by domain, owner, health and connection.',
    fixture: {
      asOf: '28 Nov / 16:40 UTC',
      domains: [
        {
          name: 'Workplace',
          assets: [
            { name: 'Staff laptops', owner: 'IT Ops', health: 'operational' },
            { name: 'Shared printer', owner: 'Facilities', health: 'offline' },
          ],
        },
        {
          name: 'Core services',
          assets: [
            { name: 'Identity directory', owner: 'IT Ops', health: 'operational' },
            { name: 'File share', owner: 'Platform', health: 'degraded' },
          ],
        },
      ],
      links: [
        { from: 'Staff laptops', to: 'Identity directory', via: 'SSO' },
        { from: 'Staff laptops', to: 'File share', via: 'SMB' },
      ],
    },
  },
  {
    slug: 'entity-relationship-model',
    title: 'Entity relationship model',
    summary: 'Distinguish data entities from their cardinalities and attributes.',
    fixture: {
      entities: [
        { id: 'account', name: 'Account', attributes: ['ID', 'Email'] },
        { id: 'ticket', name: 'Ticket', attributes: ['ID', 'Subject', 'Status'] },
      ],
      relationships: [{ from: 'account', to: 'ticket', verb: 'opens', atFrom: '1', atTo: '0..*' }],
    },
  },
  {
    slug: 'deployment-zones',
    title: 'Deployment zones',
    summary: 'Nest release workloads under their hosts, fault zones and environment.',
    fixture: {
      environment: 'production',
      zones: [
        {
          name: 'west-01',
          hosts: [
            {
              name: 'edge-01',
              workloads: [
                { name: 'Docs gateway', version: '2.4.1', status: 'ready' },
                { name: 'Asset proxy', version: '1.7.0', status: 'ready' },
              ],
            },
          ],
        },
        {
          name: 'west-02',
          hosts: [
            {
              name: 'edge-02',
              workloads: [
                { name: 'Docs gateway', version: '2.4.2', status: 'rolling' },
                { name: 'Asset proxy', version: '1.7.0', status: 'blocked' },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'uml-class-map',
    title: 'UML class map',
    summary: 'Lay out class compartments, signatures, visibility and type relationships.',
    fixture: {
      classes: [
        {
          name: 'TicketRepository',
          stereotype: 'interface',
          methods: [{ visibility: 'public', signature: 'find(id): Ticket' }],
        },
        {
          name: 'SqlTicketRepository',
          attributes: [{ visibility: 'private', signature: 'db: Connection' }],
          methods: [{ visibility: 'public', signature: 'find(id): Ticket' }],
        },
      ],
      relations: [{ from: 'SqlTicketRepository', to: 'TicketRepository', kind: 'implements' }],
    },
  },
  {
    slug: 'database-schema-map',
    title: 'Database schema',
    summary: 'Inspect physical columns, SQL types, nullability and key references.',
    fixture: {
      engine: 'PostgreSQL',
      tables: [
        {
          name: 'account',
          columns: [
            { name: 'id', type: 'UUID', key: 'PK', nullable: false },
            { name: 'email', type: 'TEXT', nullable: false },
          ],
        },
        {
          name: 'ticket',
          columns: [
            { name: 'id', type: 'UUID', key: 'PK', nullable: false },
            { name: 'account_id', type: 'UUID', key: 'FK', nullable: false, references: 'account.id' },
            { name: 'closed_at', type: 'TIMESTAMPTZ', nullable: true },
          ],
        },
      ],
    },
  },
  {
    slug: 'architecture-layer-stack',
    title: 'Architecture layer stack',
    summary: 'Show responsibilities and dependency direction across a rectangular stack.',
    fixture: {
      layers: [
        {
          name: 'Presentation',
          responsibility: 'Serve operator workflows.',
          modules: ['Console'],
          dependsOn: ['Application'],
        },
        {
          name: 'Application',
          responsibility: 'Coordinate inventory and rollouts.',
          modules: ['Inventory', 'Release'],
          dependsOn: ['Persistence'],
        },
        {
          name: 'Persistence',
          responsibility: 'Store and retrieve system state.',
          modules: ['Repository', 'Event log'],
        },
      ],
    },
  },
  {
    slug: 'nested-system-boundaries',
    title: 'Nested system boundaries',
    summary: 'Represent scope and ownership as boxes inside boxes.',
    fixture: {
      boundaries: [
        {
          name: 'Platform workspace',
          items: [{ name: 'Identity provider', kind: 'shared', detail: 'Cross-project access' }],
          groups: [
            {
              name: 'Observability',
              items: [
                { name: 'Collector', kind: 'ingest', detail: 'Receives service telemetry' },
                { name: 'Metrics store', kind: 'storage', detail: 'Retains operational samples' },
              ],
            },
          ],
        },
      ],
      note: 'Containment denotes ownership, not traffic.',
    },
  },
];
