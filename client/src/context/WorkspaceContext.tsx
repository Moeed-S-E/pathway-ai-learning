import { createContext, useContext, useState, useEffect, ReactNode, FormEvent, useMemo } from "react";
import { api } from "../services/pathwayApi";
import type { Task, Timeline, Workspace, Roadmap } from "../types/pathway";

interface WorkspaceContextType {
  workspace: Workspace | null;
  loading: boolean;
  working: boolean;
  target: string;
  setTarget: (target: string) => void;
  sources: string[];
  setSources: React.Dispatch<React.SetStateAction<string[]>>;
  sourceDraft: string;
  setSourceDraft: (draft: string) => void;
  timeline: Timeline;
  setTimeline: (timeline: Timeline) => void;
  dayIndex: number;
  setDayIndex: (index: number) => void;
  chatDraft: string;
  setChatDraft: (draft: string) => void;
  notice: string;
  error: string;
  setError: (error: string) => void;
  addSource: () => void;
  ingest: (event: FormEvent) => Promise<void>;
  generateRoadmap: () => Promise<void>;
  toggleTask: (task: Task) => Promise<void>;
  sendChat: (event: FormEvent) => Promise<void>;
  ready: boolean;
  status: string;
  progress: number;
  roadmap: Roadmap | null;
  days: Roadmap["dailyPlan"];
  day: Roadmap["dailyPlan"][0] | null;
  tasks: Task[];
  completed: number;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [target, setTarget] = useState("");
  const [sources, setSources] = useState<string[]>([]);
  const [sourceDraft, setSourceDraft] = useState("");
  const [timeline, setTimeline] = useState<Timeline>("8 weeks");
  const [dayIndex, setDayIndex] = useState(0);
  const [chatDraft, setChatDraft] = useState("");
  const [notice, setNotice] = useState("Add your own documentation to start. This workspace contains no generated sample data.");
  const [error, setError] = useState("");

  useEffect(() => {
    if (notice || error) {
      const timer = setTimeout(() => {
        setNotice("");
        setError("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notice, error]);

  useEffect(() => {
    let retries = 3;
    const fetchWorkspace = () => {
      api<{ workspace: Workspace | null }>("/api/workspace")
        .then(({ workspace: saved }) => {
          setWorkspace(saved);
          if (saved) {
            setTarget(saved.sourceSet.learningTarget);
            setSources(saved.sourceSet.sources);
            setTimeline(saved.sourceSet.timeline);
            setNotice(saved.roadmap ? "Restored your latest roadmap, tasks, and chat history." : "Your source context is saved. Generate a roadmap when ready.");
          }
          setLoading(false);
        })
        .catch((reason) => {
          if (retries > 0) {
            retries--;
            setTimeout(fetchWorkspace, 1500); // Wait 1.5s for backend to wake up
          } else {
            setError(reason instanceof Error ? reason.message : "Unable to load workspace.");
            setLoading(false);
          }
        });
    };

    fetchWorkspace();
  }, []);

  const roadmap = workspace?.roadmap?.data ?? null;
  const days = roadmap?.dailyPlan ?? [];
  const day = days[dayIndex] ?? null;
  const tasks = day ? workspace?.tasks.filter((task) => String(task.day) === String(day.day)) ?? [] : [];
  const completed = workspace?.tasks.filter((task) => task.complete).length ?? 0;
  const progress = workspace?.tasks.length ? Math.round((completed / workspace.tasks.length) * 100) : 0;
  const ready = target.trim().length >= 8 && sources.length > 0;
  const status = useMemo(() => (roadmap ? `${progress}% complete` : workspace ? "Context ready" : "No active roadmap"), [progress, roadmap, workspace]);

  function addSource() {
    const url = sourceDraft.trim();
    try {
      new URL(url);
    } catch {
      setError("Enter a complete documentation URL beginning with https:// or http://.");
      return;
    }
    if (sources.includes(url)) {
      setError("That source URL is already added.");
      return;
    }
    setSources((current) => [...current, url]);
    setSourceDraft("");
    setError("");
  }

  async function ingest(event: FormEvent) {
    event.preventDefault();
    if (!ready) {
      setError("Add a learning target and at least one documentation URL.");
      return;
    }
    setWorking(true);
    setError("");
    try {
      const result = await api<{ sourceSet: Workspace["sourceSet"] }>("/api/ingest", {
        method: "POST",
        body: JSON.stringify({ learningTarget: target, sources, timeline }),
      });
      setWorkspace({ sourceSet: result.sourceSet, roadmap: null, tasks: [], messages: [] });
      setNotice("Documentation context ingested. Generate your roadmap when ready.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to ingest documentation.");
    } finally {
      setWorking(false);
    }
  }

  async function generateRoadmap() {
    if (!workspace) return;
    setWorking(true);
    setError("");
    try {
      const result = await api<{ roadmap: Workspace["roadmap"]; tasks: Task[] }>("/api/roadmap", {
        method: "POST",
        body: JSON.stringify({ sourceSetId: workspace.sourceSet.id, timeline }),
      });
      setWorkspace((current) => (current ? { ...current, roadmap: result.roadmap, tasks: result.tasks } : current));
      setDayIndex(0);
      setNotice("Your documentation-grounded roadmap is ready.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to generate roadmap.");
    } finally {
      setWorking(false);
    }
  }

  async function toggleTask(task: Task) {
    try {
      const result = await api<{ task: { id: string; complete: boolean } }>(`/api/tasks/${task.id}`, {
        method: "PATCH",
        body: JSON.stringify({ complete: !task.complete }),
      });
      setWorkspace((current) =>
        current
          ? {
            ...current,
            tasks: current.tasks.map((item) => (item.id === result.task.id ? { ...item, complete: result.task.complete } : item)),
          }
          : current
      );
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to update task.");
    }
  }

  async function sendChat(event: FormEvent) {
    event.preventDefault();
    const message = chatDraft.trim();
    if (!message || !workspace || !roadmap) return;
    setWorking(true);
    setChatDraft("");
    setWorkspace((current) => (current ? { ...current, messages: [...current.messages, { role: "user", content: message }] } : current));
    try {
      const currentDay = roadmap.dailyPlan[dayIndex];
      const dayContext = currentDay ? `Day ${currentDay.day}: ${currentDay.theme}\nTasks:\n${currentDay.blocks.map(b => `- ${b.time} (${b.durationMinutes}m): ${b.title}\n  ${b.detail}`).join('\n')}` : undefined;

      const result = await api<{ answer: string; citations: string[] }>("/api/chat", {
        method: "POST",
        body: JSON.stringify({ sourceSetId: workspace.sourceSet.id, message, dayContext }),
      });
      setWorkspace((current) =>
        current
          ? {
            ...current,
            messages: [...current.messages, { role: "assistant", content: `${result.answer}\n\nSource scope: ${result.citations.join(" · ")}` }],
          }
          : current
      );
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to answer question.");
    } finally {
      setWorking(false);
    }
  }

  const value = {
    workspace,
    loading,
    working,
    target,
    setTarget,
    sources,
    setSources,
    sourceDraft,
    setSourceDraft,
    timeline,
    setTimeline,
    dayIndex,
    setDayIndex,
    chatDraft,
    setChatDraft,
    notice,
    error,
    setError,
    addSource,
    ingest,
    generateRoadmap,
    toggleTask,
    sendChat,
    ready,
    status,
    progress,
    roadmap,
    days,
    day,
    tasks,
    completed
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
