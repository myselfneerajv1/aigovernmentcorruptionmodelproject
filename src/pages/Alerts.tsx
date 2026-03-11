import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, FileWarning, Activity, CheckCircle2, ChevronRight, X } from "lucide-react";
import { mockAlerts, formatINR } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

const Alerts = () => {
  const [alerts, setAlerts] = useState(mockAlerts);

  const dismissAlert = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "high": return <AlertCircle className="w-5 h-5 text-destructive" />;
      case "medium": return <FileWarning className="w-5 h-5 text-warning" />;
      case "low": return <Activity className="w-5 h-5 text-success" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  // Group alerts by status
  const unreadAlerts = alerts.filter(a => a.status === "new");
  const readAlerts = alerts.filter(a => a.status === "resolved" || a.status === 'investigating');

  const criticalCount = alerts.filter(a => a.type === "high" && a.status === "new").length;

  return (
    <div className="space-y-6 max-w-[1000px] mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">System Alerts</h1>
            <p className="text-sm text-muted-foreground mt-1">Real-time anomaly detection and risk flagging</p>
          </div>
          {criticalCount > 0 && (
            <div className="bg-destructive/10 text-destructive px-3 py-1.5 rounded-lg border border-destructive/20 flex items-center gap-2 animate-pulse-glow">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">{criticalCount} Critical Action{criticalCount !== 1 ? 's' : ''} Required</span>
            </div>
          )}
      </div>

      <div className="space-y-8">
        {/* Unread Alerts Section */}
        <section>
            <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-foreground">New Detections</h2>
                <Badge variant="secondary" className="rounded-full shadow-sm">{unreadAlerts.length}</Badge>
            </div>
            
            <div className="space-y-3">
                <AnimatePresence>
                    {unreadAlerts.length === 0 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-xl p-8 text-center border-dashed border-2">
                            <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-3 opacity-80" />
                            <p className="text-sm text-muted-foreground font-medium text-balance">All clear. No new high-risk anomalies detected.</p>
                        </motion.div>
                    ) : (
                        unreadAlerts.map((alert) => (
                        <motion.div
                            key={alert.id}
                            layout
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                            className="group glass-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 hover:border-border transition-all cursor-pointer relative overflow-hidden bg-card/60 hover:bg-card"
                        >
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/20 group-hover:bg-primary transition-colors" />
                            
                            <div className="flex-shrink-0 mt-1 pl-1">
                                {getIcon(alert.type)}
                            </div>
                            
                            <div className="flex-1 min-w-0 pr-8 sm:pr-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <h3 className="text-base font-bold text-foreground leading-tight group-hover:text-primary transition-colors">{alert.title}</h3>
                                    {alert.type === 'high' && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Urgent</Badge>}
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{alert.description}</p>
                                
                                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                                    <span className="flex items-center gap-1.5 text-foreground font-medium bg-secondary/50 px-2 py-1 rounded-md border border-border/50">
                                        <span className={`w-1.5 h-1.5 rounded-full ${alert.type === 'high' ? 'bg-destructive' : alert.type === 'medium' ? 'bg-warning' : 'bg-success'}`} /> System Alert
                                    </span>
                                    <span className="text-muted-foreground ml-auto bg-background px-2 py-1 rounded-md">
                                        {new Date(alert.createdAt).toLocaleString('en-IN', { hour: 'numeric', minute: '2-digit', day: 'numeric', month: 'short' })}
                                    </span>
                                </div>
                            </div>

                            <div className="absolute right-4 top-4 sm:relative sm:right-auto sm:top-auto flex sm:flex-col items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={(e) => dismissAlert(alert.id, e)}
                                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                                    title="Dismiss alert"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <ChevronRight className="w-5 h-5 text-muted-foreground hidden sm:block" />
                            </div>
                        </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </section>

        {/* Investigating / Read Section */}
        {readAlerts.length > 0 && (
            <section className="opacity-70 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 mb-4">
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Investigating / Archive</h2>
                </div>
                <div className="space-y-3">
                    <AnimatePresence>
                        {readAlerts.map(alert => (
                            <motion.div
                                key={alert.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="glass-card rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center sm:items-start"
                            >
                                <div className="flex-shrink-0 opacity-50 flex items-center h-full">
                                    {getIcon(alert.type)}
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2">
                                    <div>
                                        <h3 className="text-sm font-semibold text-foreground line-clamp-1">{alert.title}</h3>
                                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{alert.description}</p>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        <Badge variant="outline" className="text-[10px] capitalize">{alert.status}</Badge>
                                        <span className="text-[11px] text-muted-foreground">
                                            {new Date(alert.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </section>
        )}
      </div>
    </div>
  );
};

export default Alerts;
