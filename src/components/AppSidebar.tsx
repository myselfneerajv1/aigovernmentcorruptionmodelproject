import { NavLink, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, Search, GitBranch, Building2, Users, FileText, Settings as SettingsIcon, Shield, 
  AlertTriangle, ChevronLeft, ChevronRight, Bell, Activity, SlidersHorizontal
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/alerts", icon: Bell, label: "Alerts" },
  { to: "/tenders", icon: Search, label: "Tender Explorer" },
  { to: "/money-trail", icon: GitBranch, label: "Money Trail" },
  { to: "/vendors", icon: Building2, label: "Vendor Watch" },
  { to: "/politicians", icon: Users, label: "Politician Monitor" },
  { to: "/reports", icon: FileText, label: "Reports" },
  { to: "/audit-logs", icon: Activity, label: "Audit Logs" },
  { to: "/admin", icon: SettingsIcon, label: "Admin Panel" },
  { to: "/settings", icon: SlidersHorizontal, label: "Settings" },
];

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-card border-r border-border z-50 flex flex-col transition-all duration-300",
      collapsed ? "w-[68px]" : "w-[240px]"
    )}>
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border gap-3">
        <div className="w-8 h-8 rounded-full shadow-sm overflow-hidden flex-shrink-0 border border-border/50 bg-white flex flex-col items-center justify-center">
            {/* Simple CSS Indian Flag */}
            <div className="w-full relative h-[33.33%] bg-[#FF9933]"></div>
            <div className="w-full relative h-[33.33%] bg-white flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border border-[#000080]" />
            </div>
            <div className="w-full relative h-[33.33%] bg-[#138808]"></div>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-bold text-foreground leading-tight">Indian Government</h1>
            <p className="text-[10px] text-muted-foreground">Corruption Detection AI</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Alert badge */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            <span className="text-xs font-semibold text-destructive">47 Active Alerts</span>
          </div>
          <p className="text-[10px] text-muted-foreground">3 critical alerts need attention</p>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="h-12 flex items-center justify-center border-t border-border text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
};

export default AppSidebar;
