type EntryLabel = { label: string; disabled?: boolean; shortcut?: string };
export type MenuAction =
  | { kind: 'heading'; label: string }
  | { kind: 'separator' }
  | (EntryLabel & { kind: 'submenu'; items: MenuAction[] })
  | (EntryLabel & { kind: 'link'; href: string; download?: boolean })
  | (EntryLabel & { kind: 'submit'; form?: string; name: string; value: string })
  | (EntryLabel & { kind: 'action'; name: string; value: string })
  | (EntryLabel & { kind: 'checkbox' | 'radio'; name: string; value: string; checked?: boolean });
export type MenuActionGroup = { label: string; items: MenuAction[] };
