export interface FieldConsoleLink {
  label: string;
  href: string;
  current?: boolean;
}

export interface FieldConsoleProps {
  title: string;
  description: string;
  layout?: string;
  sections?: { title: string; text: string }[];
  nav?: { label: string; links: FieldConsoleLink[] }[];
  views?: FieldConsoleLink[];
  transcript?: { label: string; value: string }[];
  records?: { name: string; stage: string; detail: string }[];
  trend?: { label: string; values: number[] };
  progress?: { label: string; value: number; max: number };
  status?: { label: string; value?: string; tone?: 'neutral' | 'success' | 'warning' | 'danger' }[];
}
