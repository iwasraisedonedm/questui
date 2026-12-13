const pin = 'c2e487d3597f59bcf76b24c9e80679740a72212b';
const base = 'https://github.com/manifoldco/promptui/blob/' + pin + '/_examples/';
export const promptuiRecipes = [
  ['confirm', 'Confirm Prompt', 'Prompts', 'Make, cancel, and restore a local decision.'],
  ['custom-prompt', 'Custom Prompt', 'Prompts', 'A bounded number prompt with live state cues.'],
  ['custom-select', 'Custom Select', 'Selectors', 'Filter, page and inspect a labeled fixture list.'],
  ['prompt', 'Number Prompt', 'Prompts', 'Validate and accept finite decimal values.'],
  ['prompt-default', 'Default Prompt', 'Prompts', 'Accept, edit, or reset a provided workspace name.'],
  ['prompt-password', 'Masked Prompt', 'Prompts', 'A masked dummy field that clears without echoing or saving.'],
  ['select', 'Day Select', 'Selectors', 'Select and confirm one day with native keyboard behavior.'],
  ['select-add', 'Select or Add', 'Selectors', 'Append a new local choice or select an existing one.'],
].map(([slug, title, section, description]) => ({
  slug,
  title,
  section,
  description,
  source: base + slug.replaceAll('-', '_') + '/main.go',
  resource: 'promptui-' + slug,
}));
