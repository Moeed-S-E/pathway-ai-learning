import { Bot, Send, Loader2 } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef } from "react";

export function ChatWidget() {
  const { workspace, chatDraft, setChatDraft, sendChat, working } = useWorkspace();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [workspace?.messages]);

  return (
    <Card className="border-zinc-200 shadow-sm font-sans flex flex-col h-full overflow-hidden">
      <CardHeader className="pb-4 shrink-0 border-b border-zinc-100 bg-zinc-50/50">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2">
              <Bot size={14} />
              <span>Learning support</span>
            </div>
            <CardTitle className="text-xl font-bold text-zinc-900">Ask within the plan.</CardTitle>
            <CardDescription className="text-zinc-500 text-xs">
              The AI only receives source context retrieved from your provided documentation.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <div className="flex-1 overflow-hidden relative bg-white min-h-[300px]">
        <ScrollArea className="h-full w-full" viewportRef={scrollRef}>
          <div className="p-4 flex flex-col gap-4">
            {workspace?.messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-32 text-zinc-400 space-y-2">
                <Bot size={24} className="opacity-50" />
                <p className="text-xs text-center">No messages yet.<br/>Ask a question about your study tasks.</p>
              </div>
            )}
            {workspace?.messages.map((message, index) => {
              const isUser = message.role === "user";
              return (
                <div 
                  key={`${message.role}-${index}`} 
                  className={`flex flex-col max-w-[85%] ${isUser ? 'self-end' : 'self-start'}`}
                >
                  <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${isUser ? 'text-emerald-700 self-end px-1' : 'text-zinc-500 px-1'}`}>
                    {isUser ? "You" : "Pathway"}
                  </span>
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    isUser 
                    ? 'bg-emerald-700 text-white rounded-tr-sm shadow-sm' 
                    : 'bg-zinc-100 text-zinc-800 rounded-tl-sm border border-zinc-200'
                  }`}>
                    {message.content}
                  </div>
                </div>
              );
            })}
            {working && chatDraft === "" && (
              <div className="flex flex-col max-w-[85%] self-start">
                <span className="text-[10px] font-bold uppercase tracking-wider mb-1 text-zinc-500 px-1">
                  Pathway
                </span>
                <div className="p-3 rounded-2xl bg-zinc-100 text-zinc-800 rounded-tl-sm border border-zinc-200 flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin text-emerald-600" />
                  <span className="text-xs text-zinc-500">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
      
      <CardContent className="p-3 bg-zinc-50 border-t border-zinc-200 shrink-0">
        <form onSubmit={sendChat} className="flex gap-2">
          <Input
            value={chatDraft}
            onChange={(event) => setChatDraft(event.target.value)}
            disabled={working}
            placeholder="Ask a question…"
            className="flex-1 bg-white border-zinc-300 shadow-sm focus-visible:ring-emerald-500 h-10 rounded-xl text-sm px-3"
          />
          <Button 
            type="submit" 
            disabled={!chatDraft.trim() || working}
            className="h-10 w-10 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm shrink-0 p-0"
          >
            {working ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
