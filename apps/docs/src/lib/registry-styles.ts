// One install entry and the package CSS files it imports, in the same directory.
const styles = [
  'styles.css',
  'theme.css',
  'tokens.css',
  'contract.css',
  'widget-region.css',
  'components.css',
  'motion.css',
] as const;

export const registryStyles = styles.map((file) => ({
  path: `packages/ui/src/${file === 'motion.css' ? 'animations/' : ''}${file}`,
  type: 'registry:file' as const,
  target: `src/styles/${file === 'styles.css' ? 'tui-theme.css' : file}`,
}));
