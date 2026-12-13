/** @type {Array<[string,string]>} */
const fields = [
  ['Input Groups', 'groups'],
  ['Input & Textarea', 'text'],
  ['Select Controls', 'select'],
  ['Radio & Checkboxes', 'choices'],
  ['Slider & Switch', 'sliders'],
  ['OTP Input', 'otp'],
  ['Settings Form', 'settings'],
  ['Permissions', 'permissions'],
  ['Responsive Layout', 'responsive'],
  ['Notification Preferences', 'notifications'],
  ['Validation Errors', 'errors'],
];
export const reuiFieldRecipes = fields.map(([title, mode], i) => ({
  id: 'reui-field-' + (i + 1),
  title,
  spec: { mode },
}));
