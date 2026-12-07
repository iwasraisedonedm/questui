import { chartCount, chartGroups, chartReference, chartVariants } from '../lib/catalog/chart-gallery-coverage.mjs';

export function GET() {
  return Response.json({reference:chartReference,chartTypes:44,tooltipPatterns:1,referenceExamples:chartCount,groups:chartGroups, variants: chartVariants});
}
