import { Compass, LayoutDashboard, ListChecks, Bot, Target } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useWorkspace } from "../context/WorkspaceContext";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  useSidebar,
} from "@/components/ui/sidebar";
import { Progress } from "@/components/ui/progress";

const nav = [
  { id: "/app", label: "Overview", Icon: LayoutDashboard },
  { id: "/app/roadmap", label: "Roadmap", Icon: Compass },
  { id: "/app/planner", label: "Daily planner", Icon: ListChecks },
  { id: "/app/chat", label: "Learning chat", Icon: Bot },
];

export function AppSidebar() {
  const { workspace, status, progress } = useWorkspace();
  const location = useLocation();
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="border-r border-zinc-200">
      <SidebarHeader className="p-4 border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white font-bold">
            <Compass size={18} />
          </div>
          {state === "expanded" && (
            <div className="flex flex-col gap-0.5 leading-none">
              <span className="font-lobster text-2xl text-emerald-900 tracking-wide">Pathway</span>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="font-bebas text-lg tracking-wider text-zinc-500">Menu</SidebarGroupLabel>
          <SidebarMenu>
            {nav.map(({ id, label, Icon }) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton 
                  isActive={location.pathname === id} 
                  tooltip={label} 
                  className="font-sans"
                  render={
                    <Link to={id}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-zinc-200">
        {workspace?.sourceSet.learningTarget && (
          <div className={`flex flex-col gap-2 overflow-hidden ${state === "collapsed" ? "items-center" : ""}`}>
            <div className={`flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold ${state === "collapsed" ? "justify-center" : ""}`}>
              <Target size={14} className="text-emerald-600 shrink-0" />
              {state === "expanded" && <span>Current Path</span>}
            </div>
            {state === "expanded" && (
              <>
                <span className="text-sm font-medium truncate font-sans text-zinc-800">{workspace.sourceSet.learningTarget}</span>
                <span className="text-xs text-muted-foreground truncate font-sans">{status}</span>
              </>
            )}
            <Progress value={progress} className="h-1.5 w-full bg-zinc-200 [&>div]:bg-emerald-600" />
          </div>
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
