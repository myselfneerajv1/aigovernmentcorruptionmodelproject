import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import StatCard from "@/components/StatCard";
import RiskBadge from "@/components/RiskBadge";
import { dashboardStats, mockAlerts, formatINR } from "@/data/mockData";
import { FileSearch, AlertTriangle, Building2, ShieldAlert, TrendingUp, IndianRupee, Clock, ArrowRight, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { Badge } from "@/components/ui/badge";

const COLORS = ["hsl(211,100%,50%)", "hsl(142,71%,45%)", "hsl(32,95%,44%)", "hsl(0,72%,51%)", "hsl(270,60%,55%)", "hsl(180,60%,45%)", "hsl(330,60%,55%)"];

const useLiveTime = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return time;
};

const getGreeting = (hour: number) => {
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
};

const Dashboard = () => {
  const currentTime = useLiveTime();
  const greeting = getGreeting(currentTime.getHours());

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 bg-secondary/20 p-4 sm:p-6 rounded-2xl border border-border/50 relative overflow-hidden">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-1 text-primary">
              <ShieldAlert className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">SatyaTrack Live System</span>
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              {greeting}, <span className="text-muted-foreground font-medium">Administrator</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
              The AI ensemble model is actively monitoring {dashboardStats.totalTenders.toLocaleString()} government tenders across {dashboardStats.riskByDepartment.length} departments.
          </p>
        </div>

        <div className="relative z-10 flex flex-col sm:items-end gap-3">
            <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border shadow-sm">
                <Clock className="w-4 h-4 text-primary animate-pulse" />
                <div className="flex flex-col">
                    <span className="text-sm font-bold font-mono text-foreground leading-tight">
                        {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute:'2-digit', second:'2-digit' })}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                        {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                    </span>
                </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-4 py-2 bg-card border border-border text-xs font-semibold rounded-lg hover:bg-secondary transition-colors flex items-center justify-center gap-2 shadow-sm">
                    <Download className="w-3.5 h-3.5" /> Export Report
                </button>
            </div>
        </div>
        
        {/* Decorative Grid SVG in background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, var(--primary) 0%, transparent 50%), linear-gradient(0deg, transparent 24%, hsl(var(--foreground)) 25%, hsl(var(--foreground)) 26%, transparent 27%, transparent 74%, hsl(var(--foreground)) 75%, hsl(var(--foreground)) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, hsl(var(--foreground)) 25%, hsl(var(--foreground)) 26%, transparent 27%, transparent 74%, hsl(var(--foreground)) 75%, hsl(var(--foreground)) 76%, transparent 77%, transparent)', backgroundSize: '100% 100%, 40px 40px, 40px 40px' }} />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard icon={FileSearch} title="Total Tenders" value={dashboardStats.totalTenders.toLocaleString()} variant="primary" />
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard icon={AlertTriangle} title="Flagged Tenders" value={dashboardStats.flaggedTenders.toLocaleString()} variant="danger" trend={{ value: 12, label: "vs last month" }} />
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="col-span-1 sm:col-span-2 xl:col-span-1">
            <StatCard icon={IndianRupee} title="Amount at Risk" value={formatINR(dashboardStats.amountAtRisk)} variant="warning" />
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard icon={Building2} title="Total Vendors" value={dashboardStats.totalVendors.toLocaleString()} variant="default" />
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard icon={ShieldAlert} title="Shell Companies" value={dashboardStats.shellCompanies.toLocaleString()} variant="danger" />
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard icon={TrendingUp} title="Active Alerts" value={dashboardStats.activeAlerts.toLocaleString()} variant="warning" trend={{ value: -5, label: "vs last week" }} />
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5 hover:border-border transition-colors">
          <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-foreground">Monthly Tender Flagging Trend</h3>
              <Badge variant="outline" className="text-[10px] font-mono">Q1 2026</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={dashboardStats.monthlyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFlagged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0,72%,51%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(0,72%,51%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(211,100%,50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(211,100%,50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12, color: 'hsl(var(--foreground))' }} />
              <Area type="monotone" dataKey="tenders" stroke="hsl(211,100%,50%)" fill="url(#colorTotal)" strokeWidth={2} name="Total Tenders" />
              <Area type="monotone" dataKey="flagged" stroke="hsl(0,72%,51%)" fill="url(#colorFlagged)" strokeWidth={2} name="Flagged for Review" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-xl p-5 hover:border-border transition-colors">
          <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-foreground">AI Risk Score Distribution</h3>
              <Badge variant="secondary" className="text-[10px]">Overall</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={dashboardStats.riskDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="range" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'hsl(var(--secondary) / 0.5)' }} contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12, color: 'hsl(var(--foreground))' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} name="Volume" barSize={40}>
                {dashboardStats.riskDistribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Dept Risk + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Department Risk */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5 lg:col-span-1 hover:border-border transition-colors">
          <h3 className="text-sm font-semibold text-foreground mb-4">Risk Volume by Department</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie 
                data={dashboardStats.riskByDepartment} 
                dataKey="flagged" 
                nameKey="dept" 
                cx="50%" 
                cy="50%" 
                outerRadius={90} 
                innerRadius={60} 
                strokeWidth={3} 
                stroke="hsl(var(--background))"
                paddingAngle={2}
              >
                {dashboardStats.riskByDepartment.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12, color: 'hsl(var(--foreground))' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-3 gap-y-2 mt-2 justify-center">
            {dashboardStats.riskByDepartment.map((d, i) => (
              <span key={d.dept} className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
                {d.dept}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card rounded-xl p-5 lg:col-span-2 flex flex-col hover:border-border transition-colors">
          <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-foreground">Critical Anomaly Feed</h3>
              <button className="text-primary text-xs font-semibold hover:underline flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
              </button>
          </div>
          <div className="space-y-3 flex-1 overflow-hidden">
            {mockAlerts.slice(0, 5).map(alert => (
              <div key={alert.id} className="group flex items-start gap-3 p-3.5 rounded-xl bg-card border border-border/50 hover:bg-secondary/40 hover:border-border transition-all cursor-pointer">
                <div className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 shadow-sm ${
                  alert.type === "high" ? "bg-destructive animate-pulse-glow" :
                  alert.type === "medium" ? "bg-warning" : "bg-success"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-4">
                      <p className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">{alert.title}</p>
                      <span className="text-[10px] text-muted-foreground font-medium flex-shrink-0 bg-secondary px-2 py-0.5 rounded">
                        {new Date(alert.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
