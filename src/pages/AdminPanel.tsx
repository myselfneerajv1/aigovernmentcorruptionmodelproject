import { motion } from "framer-motion";
import { Users, Database, Cpu, Shield, Activity, RefreshCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const AdminPanel = () => {
  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-sm text-muted-foreground">Manage users, data sources, and ML model retraining</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Users */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2"><Users className="w-4 h-4" /> User Management</h3>
            <button className="text-xs gradient-primary text-primary-foreground px-3 py-1.5 rounded-lg">Add User</button>
          </div>
          <div className="space-y-2">
            {[
              { name: "Rajiv Sharma", role: "Admin", email: "rajiv@cag.gov.in", status: "active" },
              { name: "Priya Mehta", role: "Auditor", email: "priya@cag.gov.in", status: "active" },
              { name: "Amit Verma", role: "Viewer", email: "amit@media.com", status: "active" },
              { name: "Sunita Das", role: "Auditor", email: "sunita@cag.gov.in", status: "inactive" },
            ].map((user, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px]">{user.role}</Badge>
                  <span className={`w-2 h-2 rounded-full ${user.status === "active" ? "bg-success" : "bg-muted-foreground"}`} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Data Sources */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4"><Database className="w-4 h-4" /> Data Sources</h3>
          <div className="space-y-3">
            {[
              { name: "CPPP (e-Procurement)", status: "connected", lastSync: "2 min ago", records: "12,847" },
              { name: "MCA21 (Corporate Registry)", status: "connected", lastSync: "1 hour ago", records: "8,432" },
              { name: "ECI (Election Affidavits)", status: "connected", lastSync: "6 hours ago", records: "4,521" },
              { name: "MCX (Commodity Prices)", status: "connected", lastSync: "Live", records: "—" },
              { name: "GSTN (Tax Data)", status: "restricted", lastSync: "N/A", records: "—" },
            ].map((src, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="text-xs font-medium text-foreground">{src.name}</p>
                  <p className="text-[10px] text-muted-foreground">Last sync: {src.lastSync} • {src.records} records</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={src.status === "connected" ? "default" : "outline"} className="text-[10px]">
                    {src.status === "connected" ? "✓ Connected" : "Restricted"}
                  </Badge>
                  <Switch checked={src.status === "connected"} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ML Models */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4"><Cpu className="w-4 h-4" /> ML Models</h3>
          <div className="space-y-3">
            {[
              { name: "XGBoost Fraud Classifier", accuracy: "94.2%", lastTrained: "2026-03-05", status: "active" },
              { name: "GNN Collusion Detector", accuracy: "91.8%", lastTrained: "2026-03-01", status: "active" },
              { name: "Isolation Forest (Pricing)", accuracy: "88.5%", lastTrained: "2026-02-28", status: "active" },
              { name: "BERT Tender Analyzer", accuracy: "92.1%", lastTrained: "2026-02-20", status: "retraining" },
            ].map((model, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="text-xs font-medium text-foreground">{model.name}</p>
                  <p className="text-[10px] text-muted-foreground">Accuracy: {model.accuracy} • Trained: {model.lastTrained}</p>
                </div>
                <div className="flex items-center gap-2">
                  {model.status === "retraining" ? (
                    <Badge className="text-[10px] bg-warning/10 text-warning border-warning/30" variant="outline">
                      <RefreshCcw className="w-3 h-3 mr-1 animate-spin" /> Retraining
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px] bg-success/10 text-success border-success/30">Active</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4"><Activity className="w-4 h-4" /> System Health</h3>
          <div className="space-y-4">
            {[
              { name: "API Server", status: "healthy", load: 23 },
              { name: "PostgreSQL", status: "healthy", load: 45 },
              { name: "Neo4j Graph DB", status: "healthy", load: 38 },
              { name: "Redis Cache", status: "healthy", load: 12 },
              { name: "Celery Workers", status: "healthy", load: 67 },
            ].map((svc, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success" /> {svc.name}
                  </span>
                  <span className="text-muted-foreground">{svc.load}%</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${svc.load}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPanel;
