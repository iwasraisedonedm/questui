import { webtuiPlugins, webtuiComponents, webtuiPatterns, webtuiPin } from '../lib/catalog/webtui-coverage.mjs';

export function GET() {
  return Response.json({pin:webtuiPin, components:webtuiComponents, patterns:webtuiPatterns, plugins:webtuiPlugins, exclusions:[]});
}
