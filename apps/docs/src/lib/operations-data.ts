export type ServiceState = 'healthy' | 'degraded' | 'maintenance' | 'offline';

export type OperationsService = {
  id: string;
  name: string;
  region: string;
  state: ServiceState;
  latency: string;
  load: number;
  version: string;
  updated: string;
  summary: string;
  log: string[];
};

export type OperationsEvent = {
  id: string;
  serviceId: string;
  severity: 'info' | 'warning' | 'critical';
  time: string;
  message: string;
};

export const operationsServices: OperationsService[] = [
  {
    id: 'edge-router',
    name: 'edge-router-01',
    region: 'us-west',
    state: 'healthy',
    latency: '24 ms',
    load: 36,
    version: '2.8.4',
    updated: '02:14 UTC',
    summary: 'Traffic is balanced across all active upstreams.',
    log: ['02:13:58Z route table refreshed', '02:13:58Z upstream pool: 4/4 ready', '02:14:00Z health probe: 24 ms'],
  },
  {
    id: 'job-runner',
    name: 'job-runner-eu-02',
    region: 'eu-central',
    state: 'degraded',
    latency: '184 ms',
    load: 82,
    version: '1.14.2',
    updated: '02:11 UTC',
    summary: 'Queue depth is elevated; workers are draining normally.',
    log: ['02:10:41Z queue depth: 1,284', '02:11:03Z worker pool: 7/8 ready', '02:11:08Z retry rate above baseline'],
  },
  {
    id: 'cache-node',
    name: 'cache-node-us-03',
    region: 'us-east',
    state: 'healthy',
    latency: '11 ms',
    load: 58,
    version: '6.2.1',
    updated: '02:13 UTC',
    summary: 'Cache hit rate is steady at the overnight baseline.',
    log: ['02:12:44Z hit rate: 94.1%', '02:12:59Z memory: 58%', '02:13:02Z health probe: 11 ms'],
  },
  {
    id: 'ingest-gateway',
    name: 'ingest-gateway-04',
    region: 'ap-south',
    state: 'maintenance',
    latency: '—',
    load: 0,
    version: '3.1.0',
    updated: '01:55 UTC',
    summary: 'Scheduled maintenance window; traffic is routed to peers.',
    log: [
      '01:55:00Z maintenance window opened',
      '01:55:02Z traffic drain complete',
      '01:55:04Z node placed in standby',
    ],
  },
];

export const operationsEvents: OperationsEvent[] = [
  {
    id: 'evt-1042',
    serviceId: 'job-runner',
    severity: 'warning',
    time: '02:11:08',
    message: 'Retry rate exceeded the overnight threshold.',
  },
  {
    id: 'evt-1041',
    serviceId: 'edge-router',
    severity: 'info',
    time: '02:09:54',
    message: 'Upstream health check completed with all peers ready.',
  },
  {
    id: 'evt-1040',
    serviceId: 'ingest-gateway',
    severity: 'info',
    time: '01:55:04',
    message: 'Maintenance window entered; traffic drain completed.',
  },
  {
    id: 'evt-1039',
    serviceId: 'cache-node',
    severity: 'info',
    time: '01:48:22',
    message: 'Cache hit rate returned to the overnight baseline.',
  },
  {
    id: 'evt-1038',
    serviceId: 'job-runner',
    severity: 'critical',
    time: '01:43:17',
    message: 'One worker missed a heartbeat; replacement started.',
  },
];

export const stateLabels: Record<ServiceState, string> = {
  healthy: 'healthy',
  degraded: 'degraded',
  maintenance: 'maintenance',
  offline: 'offline',
};
