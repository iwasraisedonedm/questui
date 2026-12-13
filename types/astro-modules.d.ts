/**
 * Minimal module type for Astro files imported by the standalone TypeScript
 * model check. Astro's own checker supplies the real component props for .astro
 * templates; this declaration keeps the model-only tsc pass from parsing them.
 */
declare module '*.astro' {
  const component: (result: unknown, props: Record<string, unknown>, slots: unknown) => unknown;
  export default component;
}
