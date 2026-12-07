import { termcnCounts, termcnExamples, termcnPin, termcnRegistry } from '../../lib/catalog/termcn-coverage.mjs';

export function GET() {
  return Response.json({pin:termcnPin, counts:termcnCounts, registry:termcnRegistry, examples:termcnExamples});
}
