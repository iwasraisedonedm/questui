/** @type {Record<string,Array<[string,string]>>} */
export const traces = {
  agent: [
    ['Read scope', 'Loaded the sample task description.'],
    ['Inspect files', 'Reviewed fictional outputs for consistency.'],
    ['Report result', 'Summarized the completed sample checks.'],
  ],
  stream: [
    ['Queue run', 'Started a local fixture.'],
    ['Process records', 'Increment visible state without a network.'],
    ['Finish preview', 'Acknowledge completion.'],
  ],
  chat: [
    ['Question received', 'A sample user requested an accessibility check.'],
    ['Review notes', 'Confirm the scope in the sample transcript.'],
    ['Respond', 'A brief local summary is ready.'],
  ],
  workers: [
    ['Coordinator', 'Owns the fictional release checklist.'],
    ['Browser check', 'One sample worker reviewed keyboard focus.'],
    ['Build check', 'Another sample worker checked the installer.'],
  ],
  approval: [
    ['Review the sample change', 'Add an item to the demo release checklist.'],
    ['Await decision', 'No change is applied until a choice is made.'],
    ['Record response', 'The approval state only changes in this preview.'],
  ],
  sources: [
    ['Source inventory', 'Reviewed local fixture metadata.'],
    ['Compare notes', 'Check which references explain the component.'],
    ['Write cited summary', 'Each link opens a local note.'],
  ],
  support: [
    ['Collect sample question', 'Recorded the fictional support issue.'],
    ['Match a help article', 'Selected the component setup note.'],
    ['Draft next step', 'No message was sent.'],
  ],
  install: [
    ['Resolve installer', 'Loaded the fixture registry entry.'],
    ['Check dependencies', 'The sample includes its local native files.'],
    ['Compile preview', 'Fixture status only, no package was installed.'],
  ],
  ci: [
    ['Lint source', 'All sample source checks completed.'],
    ['Build fixture', 'The example produced a local artifact.'],
    ['Browser checks', 'Inspect the sample release report.'],
  ],
  spans: [
    ['Page render', 'Request span: 32 ms.'],
    ['Local cache read', 'Child span: 8 ms.'],
    ['Render component', 'Child span: 12 ms.'],
  ],
  error: [
    ['Open report', 'Sample navigation succeeded.'],
    ['Load preview', 'A local specimen response was incomplete.'],
    ['Record warning', 'The fixture shows a named error state.'],
  ],
  query: [
    ['Read fixture rows', 'Sample planner: table scan.'],
    ['Apply filter', 'Keep records matching the local status.'],
    ['Return results', 'Sort the sample rows by age.'],
  ],
  data: [
    ['Load fixture', 'A sample batch contains 25 records.'],
    ['Normalize rows', 'Remove irrelevant whitespace.'],
    ['Write summary', 'The preview exports no data.'],
  ],
  webhook: [
    ['First attempt', 'The fictional endpoint timed out.'],
    ['Retry', 'The fixture simulated a temporary error.'],
    ['Accepted', 'The sample finished locally.'],
  ],
  csv: [
    ['Parse header', 'Found name, status, and date columns.'],
    ['Check rows', 'One sample row needs review.'],
    ['Summarize import', 'No file was uploaded.'],
  ],
  audit: [
    ['Review access', 'Check example role assignments.'],
    ['Check logging', 'A sample record is present.'],
    ['Document findings', 'No external system was accessed.'],
  ],
  findings: [
    ['Review keyboard order', 'The sample labels were readable.'],
    ['Check focus state', 'One style needs review.'],
    ['Return notes', 'Local findings only.'],
  ],
  eval: [
    ['Load evaluation set', 'Read the fictional benchmark rows.'],
    ['Run sample evaluation', 'Local fixture checks: 8 of 10.'],
    ['Summarize', 'Review the two sample misses.'],
  ],
  access: [
    ['Read sample request', 'A fictional viewer asked for access.'],
    ['Check policy', 'The sample allows read but not publish.'],
    ['Record decision', 'No permission or account was changed.'],
  ],
  identity: [
    ['Review profile', 'A fictional record has a display name.'],
    ['Check sample confirmation', 'No identifying information was collected.'],
    ['Complete review', 'Local example only.'],
  ],
  domain: [
    ['Verify sample domain', 'Example address: docs.example.com.'],
    ['Check configuration', 'No DNS records were queried or changed.'],
    ['Record result', 'The sample record is ready.'],
  ],
  transcode: [
    ['Read sample media', 'A fixture video has 32 display frames.'],
    ['Encode preview', 'The sample only displays progress.'],
    ['Complete preview', 'No file was processed or uploaded.'],
  ],
};
/** @type {Record<string,Array<[string,string]>>} */
export const timelines = {
  basic: [
    ['Plan the preview', 'Write a worklist for the sample.'],
    ['Build the layout', 'Compose the native terminal components.'],
    ['Verify the result', 'Review the local checklist before release.'],
  ],
  roadmap: [
    ['Foundation', 'Agree on tokens and keyboard rules.'],
    ['Reference gallery', 'Map the source examples.'],
    ['Release', 'Publish the verified set.'],
  ],
  order: [
    ['Order created', 'A fictional request entered the queue.'],
    ['Packed', 'Sample inventory was reserved.'],
    ['Delivered', 'No item was actually shipped.'],
  ],
  git: [
    ['Commit source', 'Update the sample design recipe.'],
    ['Open pull request', 'Review the recorded changes.'],
    ['Merge preview', 'Finish the example workflow.'],
  ],
  milestones: [
    ['Prototype reviewed', 'Confirm the initial direction.'],
    ['Native controls ready', 'Verify keyboard and focus behavior.'],
    ['Sample release', 'Inspect the reference preview.'],
  ],
  pipeline: [
    ['Extract rows', 'Load the local fixture.'],
    ['Validate fields', 'Check matching row types.'],
    ['Render report', 'Produce the sample result.'],
  ],
  items: [
    ['Component catalog', 'Finish the installation guide.'],
    ['Theme experiments', 'Compare two palette variants.'],
    ['Accessibility pass', 'Audit the sample interaction states.'],
  ],
  horizontal: [
    ['Plan', 'Define the demo scope.'],
    ['Build', 'Use the terminal components.'],
    ['Test', 'Verify the sample.'],
    ['Ship', 'Publish the preview.'],
  ],
  leading: [
    ['Receipt captured', 'First timestamp in the sample.'],
    ['Review started', 'Check the fictional record.'],
    ['Review closed', 'The example is complete.'],
  ],
  deploy: [
    ['Preview ready', 'The sample preview passed.'],
    ['Production check', 'Verify the fixture deployment target.'],
    ['Alias check', 'No external domain changed.'],
  ],
  avatars: [
    ['Lee Tang updated design tokens', 'Marked the sample for review.'],
    ['Morgan Kim checked the preview', 'Verified the local guidelines.'],
    ['River Shaw approved the fixture', 'No external notification sent.'],
  ],
  compact: [
    ['Draft', 'Preview started.'],
    ['Review', 'Keyboard check.'],
    ['Done', 'Sample complete.'],
  ],
};
