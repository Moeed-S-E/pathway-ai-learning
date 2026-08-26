import { useState } from "react";
import { ListChecks, CheckCircle2, Check, Circle, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChatWidget } from "../components/ChatWidget";

export function Planner() {
  const { workspace, roadmap, days, day, dayIndex, setDayIndex, tasks, toggleTask, progress, completed } = useWorkspace();

  const initialWeek = Math.floor(dayIndex / 7);
  const [weekIndex, setWeekIndex] = useState(initialWeek);

  const totalWeeks = Math.ceil(days.length / 7);
  const visibleDays = days.slice(weekIndex * 7, (weekIndex + 1) * 7);

  if (!roadmap) {
    return (
      <Card className="max-w-2xl mx-auto mt-12 border-dashed border-2 bg-zinc-50/50">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
          <div className="h-16 w-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center">
            <BookOpen size={32} />
          </div>
          <CardTitle className="font-bebas text-2xl text-zinc-700 tracking-wide">Your planner will appear here.</CardTitle>
          <CardDescription className="max-w-md font-sans text-sm">
            Generate a roadmap first to see your daily study plan.
          </CardDescription>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500 pb-16">
      <div className="lg:col-span-8 space-y-6">
        <Card className="border-zinc-200 shadow-sm font-sans">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2">
                  <ListChecks size={14} />
                  <span>Study planner</span>
                </div>
                <CardTitle className="text-2xl font-bold text-zinc-900">
                  {String(day?.day).match(/^(day|week|month|phase)/i) ? day?.day : (day?.day ? `Phase ${day.day}` : "Study plan")}
                </CardTitle>
                <CardDescription className="text-zinc-500 font-medium">{day?.theme}</CardDescription>
              </div>
              <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 whitespace-nowrap">
                {tasks.filter((task) => task.complete).length}/{tasks.length} complete
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Pagination */}
            <div className="border-y border-zinc-100 bg-zinc-50/50 px-6 py-3 flex items-center justify-between gap-4 overflow-x-auto">
              <button
                onClick={() => setWeekIndex(Math.max(0, weekIndex - 1))}
                disabled={weekIndex === 0}
                className="p-1.5 rounded-md hover:bg-zinc-200 text-zinc-600 disabled:opacity-30 transition-colors shrink-0"
                aria-label="Previous Page"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex gap-2 justify-center flex-1">
                {visibleDays.map((item, localIndex) => {
                  const globalIndex = weekIndex * 7 + localIndex;
                  const label = String(item.day).match(/^(day|week|month|phase)/i) ? item.day : `Phase ${item.day}`;
                  return (
                    <button
                      key={`${item.day}-${globalIndex}`}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${dayIndex === globalIndex
                        ? "bg-emerald-700 text-white shadow-sm"
                        : "bg-white text-zinc-600 border border-zinc-200 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700"
                        }`}
                      onClick={() => setDayIndex(globalIndex)}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setWeekIndex(Math.min(totalWeeks - 1, weekIndex + 1))}
                disabled={weekIndex === totalWeeks - 1 || totalWeeks === 0}
                className="p-1.5 rounded-md hover:bg-zinc-200 text-zinc-600 disabled:opacity-30 transition-colors shrink-0"
                aria-label="Next Page"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Task List */}
            <div className="px-6 py-4 flex flex-col">
              {tasks.map((task, index) => (
                <div
                  key={task.id}
                  className={`flex gap-4 py-5 group cursor-pointer transition-colors hover:bg-zinc-50/50 px-2 rounded-xl ${index !== tasks.length - 1 ? 'border-b border-zinc-100' : ''}`}
                  onClick={() => toggleTask(task)}
                >
                  <button
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-110 ${task.complete
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-zinc-50 border-zinc-300 text-zinc-300 group-hover:border-emerald-400 group-hover:bg-emerald-50"
                      }`}
                    onClick={(e) => { e.stopPropagation(); toggleTask(task); }}
                    aria-label={`Mark ${task.title} ${task.complete ? "incomplete" : "complete"}`}
                  >
                    {task.complete ? <Check size={14} className="stroke-[3]" /> : <Circle size={14} />}
                  </button>
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                      <span>{task.time}</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                      <span>{task.durationMinutes} min</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                      <span className="truncate max-w-[150px] text-emerald-600" title={task.source}>{task.source}</span>
                    </div>
                    <h3 className={`text-[15px] font-bold mt-1 transition-colors ${task.complete ? "text-zinc-400 line-through decoration-emerald-500 decoration-2" : "text-zinc-900"
                      }`}>
                      {task.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mt-1">
                      {task.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-6">
        <Card className="border-zinc-200 shadow-sm font-sans bg-zinc-900 text-white border-none shrink-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
              <CheckCircle2 size={14} />
              <span>Progress tracker</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <strong className="block text-7xl font-bebas tracking-wide text-emerald-400">
                {progress}%
              </strong>
              <p className="text-zinc-400 text-sm mt-2 font-medium">
                <span className="text-white font-bold">{completed}</span> of {workspace?.tasks.length || 0} study blocks complete.
              </p>
            </div>

            <Progress 
              value={progress} 
              className="h-2.5 [&_[data-slot=progress-track]]:bg-white [&_[data-slot=progress-indicator]]:bg-emerald-500" 
            />

            <p className="text-xs text-zinc-500 bg-zinc-800/50 p-3 rounded-lg border border-zinc-800">
              Your progress is automatically saved to the cloud.
            </p>
          </CardContent>
        </Card>

        <div className="flex-1 min-h-[500px]">
          <ChatWidget />
        </div>
      </div>
    </div>
  );
}
