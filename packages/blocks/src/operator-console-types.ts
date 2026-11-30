type Stage = { label: string; note: string; state: 'passed' | 'pending' | 'attention' };
type Volume = { label: string; state: 'online' | 'read-only' | 'offline'; blocks: number };
export interface OperatorConsoleProps {
  title: string;
  description: string;
  host?: string;
  captured?: string;
  checks?: Stage[];
  volumes?: Volume[];
  jobs?: { label: string; complete?: number; note: string }[];
  inspections?: { query: string; lines: string[] }[];
  status?: { label: string; value?: string; tone?: 'neutral' | 'success' | 'warning' | 'danger' }[];
}
