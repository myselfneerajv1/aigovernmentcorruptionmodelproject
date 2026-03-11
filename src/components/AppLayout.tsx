import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import { Bell, User } from "lucide-react";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div className="ml-[240px] transition-all duration-300">
        {/* Top bar */}
        <header className="h-16 bg-card/80 backdrop-blur-xl border-b border-border sticky top-0 z-40 flex items-center justify-between px-6">
          <div>
            <p className="text-xs text-muted-foreground">Government of India • Transparency Platform</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-border">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-foreground">Auditor</p>
                <p className="text-[10px] text-muted-foreground">CAG Office</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
