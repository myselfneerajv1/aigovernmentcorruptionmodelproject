import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockPoliticians, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { User, TrendingUp, AlertTriangle, Landmark, ChevronDown, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

type PoliticianSort = "risk-desc" | "suspicious-desc";

const PoliticianMonitor = () => {
  const [sortBy, setSortBy] = useState<PoliticianSort>("risk-desc");
  const [expanded, setExpanded] = useState<string | null>(null);

  const chartData = useMemo(() => {
     return mockPoliticians.map(p => ({
        name: p.name.split(" ").pop(),
        declared: p.declaredAssets / 1_00_00_000,
        suspicious: p.suspiciousIncome / 1_00_00_000,
     })).sort((a, b) => b.suspicious - a.suspicious);
  }, []);

  const sortedPoliticians = useMemo(() => {
      return [...mockPoliticians].sort((a, b) => {
          if (sortBy === "risk-desc") return b.riskScore - a.riskScore;
          if (sortBy === "suspicious-desc") return b.suspiciousIncome - a.suspiciousIncome;
          return 0;
      });
  }, [sortBy]);

  return (
    <div className="space-y-6 max-w-[1400px] pb-10">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Politician Asset Monitor</h1>
          <p className="text-sm text-muted-foreground mt-1">Track declared legal assets versus flagged suspicious income for political figures</p>
        </div>
        <div className="flex gap-2 bg-card p-1 rounded-lg border border-border shadow-sm">
            <button 
                onClick={() => setSortBy("risk-desc")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${sortBy === "risk-desc" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"}`}
            >
                Highest Risk
            </button>
            <button 
                onClick={() => setSortBy("suspicious-desc")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${sortBy === "suspicious-desc" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"}`}
            >
                Highest Variance
            </button>
        </div>
      </div>

      {/* Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 border-border/50">
        <h3 className="text-sm font-semibold text-foreground mb-4">Top Discrepancies: Declared Assets vs Suspicious Income (₹ Crores)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val}Cr`} />
            <Tooltip 
                cursor={{ fill: 'hsl(var(--secondary) / 0.5)' }}
                contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12, color: 'hsl(var(--foreground))' }} 
            />
            <Bar dataKey="declared" name="Declared Assets (Legal)" radius={[4, 4, 0, 0]} fill="hsl(var(--primary))" barSize={32} />
            <Bar dataKey="suspicious" name="Suspicious Income (Flagged)" radius={[4, 4, 0, 0]} fill="hsl(var(--destructive))" barSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {sortedPoliticians.map((pol, i) => (
          <motion.div
            layout
            key={pol.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`glass-card rounded-xl overflow-hidden transition-all duration-200 ${expanded === pol.id ? 'ring-1 ring-primary/30 shadow-lg' : 'hover:border-border/80'}`}
          >
            <div 
                className="p-5 cursor-pointer hover:bg-secondary/20 transition-colors"
                onClick={() => setExpanded(expanded === pol.id ? null : pol.id)}
            >
                <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-2 ${pol.riskScore >= 0.8 ? 'border-destructive/30 bg-destructive/10 text-destructive' : 'border-border bg-secondary text-muted-foreground'}`}>
                        <User className="w-5 h-5" />
                    </div>
                    <div>
                    <h3 className="text-base font-bold text-foreground leading-tight">{pol.name}</h3>
                    <p className="text-[11px] text-muted-foreground font-medium mt-0.5">{pol.party} • {pol.constituency}, {pol.state}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <RiskBadge score={pol.riskScore} size="md" />
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${expanded === pol.id ? 'rotate-180 text-primary' : ''}`} />
                </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1.5 font-medium uppercase tracking-wider text-[10px]">
                        <Landmark className="w-3.5 h-3.5" /> Declared Legal Assets
                    </div>
                    <p className="font-bold text-foreground text-sm">{formatINR(pol.declaredAssets)}</p>
                </div>
                <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-3 shadow-sm">
                    <div className="flex items-center gap-1.5 text-destructive mb-1.5 font-medium uppercase tracking-wider text-[10px]">
                        <TrendingUp className="w-3.5 h-3.5" /> Suspicious Influx
                    </div>
                    <p className="font-bold text-destructive text-sm" title={`Variance: ${(((pol.suspiciousIncome) / pol.declaredAssets) * 100).toFixed(1)}%`}>{formatINR(pol.suspiciousIncome)}</p>
                </div>
                </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
                {expanded === pol.id && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: "auto", opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-secondary/30 border-t border-border/50"
                    >
                        <div className="p-5">
                            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">Auditor Findings / AI Flags</h4>
                            
                            {pol.flags.length > 0 ? (
                                <div className="space-y-2 mb-4">
                                    {pol.flags.map((flag, i) => (
                                    <div key={i} className="text-xs bg-destructive/10 border border-destructive/20 text-destructive px-3 py-2 rounded-lg flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 shrink-0" />
                                        <span className="leading-relaxed font-medium">{flag}</span>
                                    </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-xs bg-success/10 border border-success/20 text-success px-3 py-2 rounded-lg flex items-center gap-2 mb-4">
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    <span className="font-medium">Assets verified against KYC. No immediate discrepancies.</span>
                                </div>
                            )}

                            <div className="bg-card border border-border rounded-lg p-4">
                                <div className="flex justify-between items-center mb-2">
                                    <h5 className="text-[11px] font-bold text-foreground uppercase tracking-wide">Network Leverage</h5>
                                    <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded font-medium">{pol.relatedContracts} Linked Contracts</span>
                                </div>
                                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${Math.min((pol.relatedContracts / 15) * 100, 100)}%` }}></div>
                                </div>
                                <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">
                                    This metric tracks the number of government contracts awarded to vendors connected to <strong>{pol.name}</strong> through first or second-degree network relationships (GNN mapping).
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PoliticianMonitor;
