export type Timeline = "8 weeks" | "3 months" | "6 months";

export type Roadmap = {
  title: string;
  summary: string;
  milestones: Array<{ title: string; duration: string; topics: string[]; resources: string[]; outcome: string }>;
  dailyPlan: Array<{ day: string; theme: string; blocks: Array<{ time: string; title: string; detail: string; source: string; durationMinutes: number }> }>;
};

export type Task = { id: string; blockId: string; day: string; time: string; title: string; detail: string; source: string; durationMinutes: number; complete: boolean };

export type Workspace = {
  sourceSet: { id: string; learningTarget: string; sources: string[]; timeline: Timeline };
  roadmap: { id: string; data: Roadmap } | null;
  tasks: Task[];
  messages: Array<{ role: "user" | "assistant"; content: string }>;
};
