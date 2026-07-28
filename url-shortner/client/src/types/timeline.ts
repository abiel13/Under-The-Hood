export interface TimelineStep {
  id: number;
  title: string;
  description: string;
  value: unknown;
  icon: string;
  status: "waiting" | "active" | "completed";
}