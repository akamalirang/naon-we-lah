import { Outlet } from "react-router-dom";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { SidebarNav } from "./SidebarNav";
import { Home, Building, Settings, LayoutDashboard } from "lucide-react";
import { MadeWithDyad } from "./made-with-dyad";

const sidebarNavItems = [
  {
    title: "Overview",
    href: "/overview",
    icon: LayoutDashboard,
  },
  {
    title: "Floors",
    href: "/floors", // This will be a parent for floor details
    icon: Building,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function DashboardLayout() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-screen w-full rounded-lg border"
    >
      <ResizablePanel defaultSize={15} minSize={10} maxSize={20}>
        <div className="flex h-full flex-col bg-sidebar-background">
          <div className="flex h-16 items-center border-b px-4">
            <h2 className="text-xl font-semibold text-sidebar-primary">IoT Dashboard</h2>
          </div>
          <div className="flex-1 overflow-auto">
            <SidebarNav items={sidebarNavItems} />
          </div>
          <MadeWithDyad />
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={85}>
        <div className="flex h-full flex-col">
          <header className="flex h-16 items-center border-b px-4">
            {/* You can add a header here, e.g., user profile, notifications */}
            <h1 className="text-2xl font-bold">Dashboard Content</h1>
          </header>
          <main className="flex-1 overflow-auto p-4">
            <Outlet />
          </main>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}