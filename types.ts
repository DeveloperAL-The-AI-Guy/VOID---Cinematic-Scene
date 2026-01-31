export interface NavLink {
  label: string;
  href: string;
}

export interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface SystemNode {
  id: string;
  title: string;
  description: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
}
