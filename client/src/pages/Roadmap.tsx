import { BookOpen, Compass, ExternalLink } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Roadmap() {
  const { workspace, roadmap } = useWorkspace();

  if (!roadmap) {
    return (
      <Card className="max-w-2xl mx-auto mt-12 border-dashed border-2 bg-zinc-50/50">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
          <div className="h-16 w-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center">
            <BookOpen size={32} />
          </div>
          <CardTitle className="font-bebas text-2xl text-zinc-700 tracking-wide">Your roadmap will appear here.</CardTitle>
          <CardDescription className="max-w-md font-sans text-sm">
            Submit your documentation, let the AI prepare your source context, and generate your customized roadmap. There are no preloaded milestones, tasks, or fake progress.
          </CardDescription>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-16">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-1">
            <Compass size={14} />
            <span>Roadmap</span>
          </div>
          <h2 className="font-lobster text-4xl text-zinc-900">{roadmap.title}</h2>
          <p className="text-zinc-600 max-w-2xl font-sans">{roadmap.summary}</p>
        </div>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-200 whitespace-nowrap mt-2 md:mt-0 font-sans">
          {workspace?.sourceSet.timeline}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
        {roadmap.milestones.map((milestone, index) => {
          const isActive = index === 0; // First milestone is active
          
          return (
            <Card key={`${milestone.title}-${index}`} className={`flex flex-col h-full font-sans transition-all ${isActive ? 'bg-emerald-700 text-white border-emerald-600 shadow-md ring-1 ring-emerald-600' : 'bg-white border-zinc-200 shadow-sm'}`}>
              <CardHeader className="pb-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-4xl font-bebas tracking-wider ${isActive ? 'text-emerald-400' : 'text-zinc-200'}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <CardTitle className={`text-lg leading-tight ${isActive ? 'text-white' : 'text-zinc-900'}`}>
                  {milestone.title}
                </CardTitle>
                <CardDescription className={`text-xs mt-2 font-medium ${isActive ? 'text-emerald-100' : 'text-zinc-500'}`}>
                  {milestone.topics.join(" · ")}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-col gap-4 justify-end">
                <div className="space-y-1">
                  <strong className={`text-[10px] uppercase tracking-wider ${isActive ? 'text-emerald-300' : 'text-zinc-500'}`}>Outcome</strong>
                  <p className={`text-sm leading-relaxed ${isActive ? 'text-emerald-50' : 'text-zinc-700'}`}>
                    {milestone.outcome}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-zinc-200/20">
                  <div className={`text-[10px] font-mono mb-2 uppercase tracking-wider ${isActive ? 'text-emerald-300' : 'text-zinc-500'}`}>
                    {milestone.duration}
                  </div>
                  <div className="flex flex-col gap-2">
                    {milestone.resources.map((resource) => (
                      <a 
                        key={resource} 
                        href={resource} 
                        target="_blank" 
                        rel="noreferrer"
                        className={`flex items-center gap-1.5 text-[10px] font-mono truncate hover:underline ${isActive ? 'text-emerald-100 hover:text-white' : 'text-emerald-600 hover:text-emerald-800'}`}
                      >
                        <ExternalLink size={12} className="shrink-0" />
                        <span className="truncate">{resource}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
