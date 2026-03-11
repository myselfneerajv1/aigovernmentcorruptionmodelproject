import { motion } from "framer-motion";
import { Activity, Search, Filter, ShieldCheck, UserCheck, FileKey, Server } from "lucide-react";
import { Input } from "@/components/ui/input";

const auditLogsData = [
  { id: "LOG-091", action: "User Login", user: "neeraj@cag.gov.in", role: "Admin", time: "2026-03-11  18:30:12", resource: "System", ip: "10.12.113.86", status: "Success", type: "auth" },
  { id: "LOG-090", action: "Report Generated", user: "priya@cag.gov.in", role: "Auditor", time: "2026-03-11  16:45:00", resource: "Vendor Risk Q1", ip: "192.168.1.15", status: "Success", type: "system" },
  { id: "LOG-089", action: "Tender Flagged", user: "SYSTEM (AI Core)", role: "AI Tool", time: "2026-03-11  15:20:44", resource: "TNDR-2026-892", ip: "localhost", status: "Automated", type: "action" },
  { id: "LOG-088", action: "Failed Login Attempt", user: "unknown@example.com", role: "Unknown", time: "2026-03-11  14:10:05", resource: "Auth Gateway", ip: "45.22.11.9", status: "Failed", type: "security" },
  { id: "LOG-087", action: "Settings Updated", user: "neeraj@cag.gov.in", role: "Admin", time: "2026-03-11  11:05:30", resource: "Global Config", ip: "10.12.113.86", status: "Success", type: "admin" },
  { id: "LOG-086", action: "User Role Modified", user: "neeraj@cag.gov.in", role: "Admin", time: "2026-03-10  09:12:00", resource: "User: sunita@cag.gov.in", ip: "10.12.113.86", status: "Success", type: "admin" }
];

const AuditLogs = () => {
  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" /> Audit Logs
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Immutable record of all system activities, access, and automated AI actions</p>
        </div>
      </div>

      {/* Controls */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search logs by user, action, or resource ID..." className="pl-9 bg-card border-border" />
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors border border-border">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors border border-border">
              Export CSV
            </button>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl overflow-hidden border border-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground bg-secondary/50 uppercase border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Log ID / Time</th>
                <th className="px-6 py-4 font-semibold">Action & Resource</th>
                <th className="px-6 py-4 font-semibold">User / Actor</th>
                <th className="px-6 py-4 font-semibold">IP Address</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {auditLogsData.map((log) => {
                 let Icon = ActionIcon(log.type);
                 return (
                <tr key={log.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-mono text-xs text-muted-foreground mb-1">{log.id}</div>
                    <div className="text-[11px] whitespace-nowrap">{log.time}</div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold text-foreground">{log.action}</span>
                     </div>
                    <div className="text-xs text-muted-foreground font-mono bg-secondary/40 inline-block px-1.5 py-0.5 rounded">{log.resource}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{log.user}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{log.role}</div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                    {log.ip}
                  </td>
                  <td className="px-6 py-4 block min-w-[100px]">
                    <span className={`px-2 py-1 text-[11px] font-medium rounded-full ${
                      log.status === "Success" ? "bg-success/10 text-success border border-success/20" :
                      log.status === "Failed" ? "bg-destructive/10 text-destructive border border-destructive/20" :
                      "bg-primary/10 text-primary border border-primary/20"
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

// Helper for icons based on log type
function ActionIcon(type: string) {
    switch (type) {
        case 'auth': return UserCheck;
        case 'security': return ShieldCheck;
        case 'admin': return FileKey;
        case 'system': return Server;
        default: return Activity;
    }
}

export default AuditLogs;
