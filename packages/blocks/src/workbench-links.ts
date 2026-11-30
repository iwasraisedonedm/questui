/** Restrict browse links to root-relative paths and same-document fragments. */
export function workbenchHref(value: string | undefined): string | undefined {
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Reject invisible characters before browsers normalize URLs.
  if (typeof value !== 'string' || !value || /[\\\s\u0000-\u001f\u007f]/u.test(value)) return undefined;
  if (value.startsWith('#') || (value.startsWith('/') && !value.startsWith('//'))) return value;
  return undefined;
}
