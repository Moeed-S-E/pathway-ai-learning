import { Sparkles, Target, Link2, FileText, X, Plus, ArrowRight, Check, Loader2 } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import type { Timeline } from "../types/pathway";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const timelineOptions: Array<{ value: Timeline; label: string; caption: string }> = [
  { value: "8 weeks", label: "Accelerated", caption: "6–8 hours a week" },
  { value: "3 months", label: "Balanced", caption: "4–6 hours a week" },
  { value: "6 months", label: "Deep dive", caption: "3–4 hours a week" },
];

export function Overview() {
  const {
    workspace,
    status,
    target,
    setTarget,
    sources,
    setSources,
    sourceDraft,
    setSourceDraft,
    timeline,
    setTimeline,
    addSource,
    ingest,
    generateRoadmap,
    ready,
    working,
    setError,
  } = useWorkspace();

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-16">
      {/* Hero Section */}
      <section className="flex flex-col gap-6 max-w-3xl">
        <h1 className="font-lobster text-5xl md:text-7xl text-zinc-900 leading-[1.1] tracking-tight">
          Turn your documentation into a plan that respects your time.
        </h1>

        <p className="text-zinc-600 text-lg leading-relaxed max-w-2xl font-sans">
          Pathway is an AI-powered learning workspace. Submit your documentation and let the platform generate a customized, actionable roadmap. No study data is created until you submit it.
        </p>

        <div className="flex items-center gap-4 bg-white border border-zinc-200 p-4 rounded-2xl w-fit shadow-sm mt-2">
          <div className="h-10 w-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
            <Target size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-emerald-700 tracking-wider uppercase font-sans">Workspace status</span>
            <strong className="text-zinc-900 font-sans">{status}</strong>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
        {/* Left Column: Intake Form */}
        <div className="lg:col-span-7">
          <Card className="border-zinc-200 shadow-sm font-sans">
            <form onSubmit={ingest}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2">
                      <Link2 size={14} />
                      <span>Source intake</span>
                    </div>
                    <CardTitle className="text-2xl font-bold text-zinc-900">What do you want to learn?</CardTitle>
                    <CardDescription className="text-zinc-500">
                      Use the sources you trust. They become the permitted context for the roadmap and learning chat.
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    {sources.length} source{sources.length === 1 ? "" : "s"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-zinc-800 flex flex-col gap-1.5">
                    Learning target *
                    <Input
                      value={target}
                      onChange={(event) => setTarget(event.target.value)}
                      placeholder="For example: build production-ready REST APIs"
                      className="bg-zinc-50 border-zinc-200 focus-visible:ring-emerald-500"
                    />
                  </label>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-zinc-800">Documentation sources *</label>
                  <div className="flex flex-col gap-2">
                    {sources.length === 0 && (
                      <p className="text-sm text-zinc-500 italic">No sources added yet.</p>
                    )}
                    {sources.map((source) => (
                      <div key={source} className="flex items-center gap-3 bg-zinc-100/80 p-2.5 rounded-lg border border-zinc-200 text-sm text-zinc-700 group">
                        <FileText size={16} className="text-emerald-600 shrink-0" />
                        <span className="flex-1 truncate font-mono text-xs">{source}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-zinc-400 hover:text-red-600 hover:bg-red-50"
                          onClick={() => setSources((current) => current.filter((item) => item !== source))}
                          aria-label={`Remove ${source}`}
                        >
                          <X size={14} />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Input
                      value={sourceDraft}
                      onChange={(event) => {
                        setSourceDraft(event.target.value);
                        setError("");
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addSource();
                        }
                      }}
                      placeholder="https://docs.example.com"
                      className="bg-zinc-50 border-zinc-200 focus-visible:ring-emerald-500 font-mono text-sm"
                    />
                    <Button type="button" variant="outline" onClick={addSource} className="shrink-0 border-zinc-200">
                      <Plus size={16} className="mr-1" />
                      Add
                    </Button>
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" disabled={!ready || working} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm h-11">
                    {working ? (
                      <Loader2 size={18} className="mr-2 animate-spin" />
                    ) : (
                      <ArrowRight size={18} className="mr-2" />
                    )}
                    {working ? "Sending sources…" : "Ingest documentation"}
                  </Button>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>

        {/* Right Column: Time Horizon */}
        <div className="lg:col-span-5">
          <Card className="border-zinc-200 shadow-sm sticky top-20 font-sans">
            <CardHeader>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2">
                <Target size={14} />
                <span>Time horizon</span>
              </div>
              <CardTitle className="text-2xl font-bold text-zinc-900">Choose your pace.</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col gap-3">
                {timelineOptions.map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    onClick={() => setTimeline(option.value)}
                    className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${timeline === option.value
                      ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500 shadow-sm"
                      : "border-zinc-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                      }`}
                  >
                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${timeline === option.value ? "border-emerald-600 border-[5px]" : "border-zinc-300"
                      }`} />
                    <div className="flex flex-col flex-1">
                      <strong className="text-zinc-900 font-bold">{option.label}</strong>
                      <span className="text-xs text-zinc-500 mt-0.5">{option.value} · {option.caption}</span>
                    </div>
                    {timeline === option.value && <Check size={18} className="text-emerald-600" />}
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <Button
                  onClick={generateRoadmap}
                  disabled={!workspace || working}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm h-11"
                >
                  {working ? (
                    <Loader2 size={18} className="mr-2 animate-spin" />
                  ) : (
                    <Sparkles size={18} className="mr-2" />
                  )}
                  {working ? "Generating…" : "Generate roadmap"}
                </Button>
                <p className="text-[11px] text-zinc-500 text-center">
                  Generation becomes available after successful document ingestion.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
