export const serviceStatuses = {
  healthy: { label: 'Healthy', tone: 'success' },
  degraded: { label: 'Degraded', tone: 'warning' },
  offline: { label: 'Offline', tone: 'danger' },
  maintenance: { label: 'Maintenance', tone: 'accent' },
  unknown: { label: 'Unknown', tone: 'neutral' },
} as const;

export type Service = {
  id: string;
  name: string;
  owner: string;
  region: string;
  status: keyof typeof serviceStatuses;
  latencyMs: number | null;
  checkedAt: string | null;
  purpose: string;
  observation: string;
  dependencies: string[];
};

export const serviceInventory: Service[] = [
  {
    id: 'edge-gateway',
    name: 'Edge gateway',
    owner: 'Platform',
    region: 'US West',
    status: 'healthy',
    latencyMs: 24,
    checkedAt: '2026-11-27T07:15:00Z',
    purpose: 'Routes incoming requests to active upstreams.',
    observation: 'Four upstreams responded to the last check.',
    dependencies: ['event-ingest'],
  },
  {
    id: 'event-ingest',
    name: 'Event ingest',
    owner: 'Data Systems',
    region: 'US West',
    status: 'healthy',
    latencyMs: 0,
    checkedAt: '2026-11-27T07:15:00Z',
    purpose: 'Accepts validated events and queues them for processing.',
    observation: 'The fixture recorded a 0 ms local acknowledgement.',
    dependencies: ['queue-worker'],
  },
  {
    id: 'queue-worker',
    name: 'Queue worker',
    owner: 'Data Systems',
    region: 'EU Central',
    status: 'degraded',
    latencyMs: 184,
    checkedAt: '2026-11-27T07:18:00Z',
    purpose: 'Processes queued events and records retry outcomes.',
    observation: 'Retry rate exceeded the recorded threshold.',
    dependencies: [],
  },
  {
    id: 'report-export',
    name: 'Report export',
    owner: 'Analytics',
    region: 'US East',
    status: 'offline',
    latencyMs: null,
    checkedAt: '2026-11-27T07:16:00Z',
    purpose: 'Exports daily summaries for review.',
    observation: 'The recorded check timed out before returning a measurement.',
    dependencies: ['event-ingest'],
  },
  {
    id: 'artifact-store',
    name: 'Artifact store',
    owner: 'Platform',
    region: 'US East',
    status: 'maintenance',
    latencyMs: null,
    checkedAt: '2026-11-27T07:05:00Z',
    purpose: 'Stores completed reports and build artifacts.',
    observation: 'Scheduled maintenance paused checks for this instance.',
    dependencies: [],
  },
  {
    id: 'cache-mirror',
    name: 'Cache mirror',
    owner: 'Platform',
    region: 'AP South',
    status: 'unknown',
    latencyMs: null,
    checkedAt: null,
    purpose: 'Provides a regional read replica for cached records.',
    observation: 'No observation was supplied. This is not an offline result.',
    dependencies: ['artifact-store'],
  },
];

export const formatLatency = (value: number | null) => (value === null ? 'Not reported' : `${value} ms`);
