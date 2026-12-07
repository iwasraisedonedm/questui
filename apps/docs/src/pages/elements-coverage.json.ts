import { elementsCoverage } from '../lib/catalog/elements-coverage.mjs';

export function GET() {
  return new Response(JSON.stringify(elementsCoverage), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
