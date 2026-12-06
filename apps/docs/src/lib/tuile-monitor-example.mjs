/** @satisfies {Omit<import('astro/types').ComponentProps<typeof import('../../../../packages/blocks/src/TuileMonitorDesk.astro').default>, 'title' | 'description'>} */
export const tuileMonitorExample = {
  host: 'Preview host',
  capturedAt: 'Snapshot 22:41:09',
  destinations: [
    { label: 'Operations', href: '/blocks/tuile-operations-console/' },
    { label: 'Monitor', href: '/blocks/tuile-monitor-desk/', current: true },
    { label: 'AI Composer', href: '/blocks/tuile-composer-desk/' },
    { label: 'Widget library', href: '/blocks/tuile-library/' },
  ],
  cpu: [8, 12, 17, 22, 29, 34, 49, 18].map((value, index) => ({ label: 'Core ' + index, value, unit: '%' })),
  memory: [
    { label: 'Used', value: 21, max: 64, unit: ' GiB' },
    { label: 'Cache', value: 18, max: 64, unit: ' GiB' },
  ],
  disks: [
    { label: 'Workspace', value: 72, max: 100, unit: '%' },
    { label: 'Archive', value: 31, max: 100, unit: '%' },
  ],
  network: [
    { label: 'Ingress samples (MiB/s)', samples: [1, 2, 4, 3, 8, 16, 13, 7, 5, 3, 4, 3, 5, 1] },
    { label: 'Egress samples (MiB/s)', samples: [1, 2, 1, 2, 4, 5, 4, 3, 3, 1, 1, 2, 1, 1] },
  ],
  processes: [
    {
      name: 'Build session',
      open: true,
      children: [{ name: 'Astro build · complete' }, { name: 'Preview server · ready' }],
    },
    { name: 'Review session', children: [{ name: 'Browser check · running' }, { name: 'Registry check · queued' }] },
  ],
};
