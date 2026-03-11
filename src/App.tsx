import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/AppLayout";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import TenderExplorer from "@/pages/TenderExplorer";
import MoneyTrail from "@/pages/MoneyTrail";
import VendorWatch from "@/pages/VendorWatch";
import PoliticianMonitor from "@/pages/PoliticianMonitor";
import Reports from "@/pages/Reports";
import AdminPanel from "@/pages/AdminPanel";
import Alerts from "@/pages/Alerts";
import AuditLogs from "@/pages/AuditLogs";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tenders" element={<TenderExplorer />} />
            <Route path="/money-trail" element={<MoneyTrail />} />
            <Route path="/vendors" element={<VendorWatch />} />
            <Route path="/politicians" element={<PoliticianMonitor />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/audit-logs" element={<AuditLogs />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
