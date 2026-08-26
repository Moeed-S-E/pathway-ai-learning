import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WorkspaceProvider, useWorkspace } from "./context/WorkspaceContext";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { Roadmap } from "./pages/Roadmap";
import { Planner } from "./pages/Planner";
import { Chat } from "./pages/Chat";
import { LandingPage } from "./pages/Landing";
import { LoaderCircle } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";

function AppContent() {
  const { loading, error, notice } = useWorkspace();

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="planner" element={<Planner />} />
          <Route path="chat" element={<Chat />} />
        </Route>
      </Routes>

      {/* Global feedback overlays */}
      {(notice || error) && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full">
          <p className={`p-4 rounded-xl border shadow-lg text-sm ${error ? 'bg-red-50 text-red-700 border-red-200' : 'bg-white text-zinc-700 border-zinc-200'}`}>
            {error || notice}
          </p>
        </div>
      )}
      {loading && (
        <div className="fixed bottom-5 right-5 z-50">
          <p className="flex items-center gap-2 p-3 rounded-xl bg-white border border-zinc-200 shadow-lg text-sm text-zinc-600">
            <LoaderCircle size={16} className="animate-spin" />
            Loading workspace…
          </p>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WorkspaceProvider>
        <TooltipProvider>
          <AppContent />
        </TooltipProvider>
      </WorkspaceProvider>
    </BrowserRouter>
  );
}
