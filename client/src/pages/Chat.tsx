import { Bot, BookOpen, FileText } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatWidget } from "../components/ChatWidget";

export function Chat() {
  const { workspace, roadmap } = useWorkspace();

  if (!roadmap) {
    return (
      <Card className="max-w-2xl mx-auto mt-12 border-dashed border-2 bg-zinc-50/50">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
          <div className="h-16 w-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center">
            <Bot size={32} />
          </div>
          <CardTitle className="font-bebas text-2xl text-zinc-700 tracking-wide">Learning chat will appear here.</CardTitle>
          <CardDescription className="max-w-md font-sans text-sm">
            Generate a roadmap first to enable context-aware learning chat.
          </CardDescription>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500 pb-16 h-[calc(100vh-140px)]">
      <div className="lg:col-span-8 flex flex-col h-full">
        <ChatWidget />
      </div>
      
      <div className="lg:col-span-4 h-full">
        <Card className="border-zinc-200 shadow-sm h-full max-h-full font-sans flex flex-col">
          <CardHeader className="pb-4 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2">
              <BookOpen size={14} />
              <span>Context in use</span>
            </div>
            <CardTitle className="text-xl font-bold text-zinc-900">Submitted documentation only.</CardTitle>
            <CardDescription className="text-zinc-500 text-xs">
              The retrieval system filters data securely before answering your questions.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full w-full pr-4">
              <div className="flex flex-col gap-3 pb-6">
                {workspace?.sourceSet.sources.map((source) => (
                  <a 
                    key={source} 
                    href={source} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-start gap-3 p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 hover:bg-emerald-50 hover:border-emerald-200 transition-colors group"
                  >
                    <div className="mt-0.5 bg-white border border-zinc-200 p-1.5 rounded-md group-hover:border-emerald-300 group-hover:text-emerald-600 shrink-0">
                      <FileText size={14} className="text-zinc-500 group-hover:text-emerald-600" />
                    </div>
                    <span className="text-xs font-mono text-zinc-600 group-hover:text-emerald-700 break-all overflow-hidden line-clamp-3">
                      {source}
                    </span>
                  </a>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
