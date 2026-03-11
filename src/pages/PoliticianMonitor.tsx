import { motion } from "framer-motion";
import { mockPoliticians, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { User, TrendingUp, AlertTriangle, Landmark } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const PoliticianMonitor = () => {
  const chartData = mockPoliticians.map(p => ({
    name: p.name.split(" ").pop(),
    declared: p.declaredAssets / 1_00_00_000,
    suspicious: p.suspiciousIncome / 1_00_00_000,
  }));

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Politician Asset Monitor</h1>
        <p className="text-sm text-muted-foreground">Track declared assets vs suspicious income for politically exposed persons</p>
      </div>

      {/* Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Declared Assets vs Suspicious Income (₹ Cr)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={2}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
            <Bar dataKey="declared" name="Declared Assets" radius={[4, 4, 0, 0]} fill="hsl(211,100%,50%)" />
            <Bar dataKey="suspicious" name="Suspicious Income" radius={[4, 4, 0, 0]} fill="hsl(0,72%,51%)" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockPoliticians.map((pol, i) => (
          <motion.div
            key={pol.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{pol.name}</h3>
                  <p className="text-[11px] text-muted-foreground">{pol.party} • {pol.constituency}, {pol.state}</p>
                </div>
              </div>
              <RiskBadge score={pol.riskScore} size="md" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs mb-3">
              <div className="bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                  <Landmark className="w-3 h-3" /> Declared Assets
                </div>
                <p className="font-semibold text-foreground">{formatINR(pol.declaredAssets)}</p>
              </div>
              <div className="bg-destructive/5 rounded-lg p-3">
                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                  <TrendingUp className="w-3 h-3" /> Suspicious Income
                </div>
                <p className="font-semibold text-destructive">{formatINR(pol.suspiciousIncome)}</p>
              </div>
            </div>

            <div className="text-xs text-muted-foreground mb-2">
              <span className="font-medium text-foreground">{pol.relatedContracts}</span> contracts linked to associates
            </div>

            {pol.flags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {pol.flags.map((flag, i) => (
                  <span key={i} className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-full flex items-center gap-1">
                    <AlertTriangle className="w-2.5 h-2.5" />{flag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PoliticianMonitor;
