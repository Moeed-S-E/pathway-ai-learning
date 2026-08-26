import { Outlet } from "react-router-dom";
import { AppSidebar } from "./Sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 w-full flex flex-col min-h-screen bg-zinc-50">
        <header className="sticky top-0 flex h-14 shrink-0 items-center gap-2 border-b border-zinc-200 bg-white px-4 md:px-6 z-10">
          <SidebarTrigger className="-ml-2 text-zinc-500 hover:text-emerald-700 hover:bg-emerald-50" />
          <Separator orientation="vertical" className="mx-2 h-4" />
          <div className="w-full flex justify-between items-center">
            <h1 className="font-bebas text-xl hidden md:block text-zinc-700 tracking-wider">Workspace</h1>
          </div>
        </header>
        <div className="flex-1 p-4 md:p-8 lg:p-12 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
