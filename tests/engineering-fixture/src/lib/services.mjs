export const services = [
  { name: 'Search', available: true, latency: 24 },
  { name: 'Queue', available: false, latency: null },
];
export const filter = (rows, term) => rows.filter((row) => row.name.toLowerCase().includes(term.trim().toLowerCase()));
