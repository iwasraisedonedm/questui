import { tuiRsCounterparts, tuiRsPatterns, tuiRsPin } from '../lib/catalog/tui-rs-coverage.mjs';

export function GET() {
  return Response.json({pin:tuiRsPin, patterns:tuiRsPatterns, counterparts:tuiRsCounterparts});
}
