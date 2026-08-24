// Note: skill/project/experience item shapes now live in src/types/api.ts —
// those sections are backend-driven (see src/lib/api.ts).

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
}
