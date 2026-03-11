import { motion } from "framer-motion";
import StatCard from "@/components/StatCard";
import RiskBadge from "@/components/RiskBadge";
import { dashboardStats, mockAlerts, formatINR } from "@/data/mockData";
import { FileSearch, AlertTriangle, Building2, ShieldAlert, TrendingUp, IndianRupee } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const COLORS = ["hsl(211,100%,50%)", "hsl(142,71%,45%)", "hsl(32,95%,44%)", "hsl(0,72%,51%)", "hsl(270,60%,55%)"];

const Dashboard = () => {
  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Real-time corruption risk monitoring • March 2026</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard icon={FileSearch} title="Total Tenders" value={dashboardStats.totalTenders.toLocaleString()} variant="primary" />
        <StatCard icon={AlertTriangle} title="Flagged Tenders" value={dashboardStats.flaggedTenders.toLocaleString()} variant="danger" trend={{ value: 12, label: "vs last month" }} />
        <StatCard icon={IndianRupee} title="Amount at Risk" value={formatINR(dashboardStats.amountAtRisk)} variant="warning" />
        <StatCard icon={Building2} title="Total Vendors" value={dashboardStats.totalVendors.toLocaleString()} variant="default" />
        <StatCard icon={ShieldAlert} title="Shell Companies" value={dashboardStats.shellCompanies.toLocaleString()} variant="danger" />
        <StatCard icon={TrendingUp} title="Active Alerts" value={dashboardStats.activeAlerts.toLocaleString()} variant="warning" trend={{ value: -5, label: "vs last week" }} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Tender Flagging Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={dashboardStats.monthlyTrend}>
              <defs>
                <linearGradient id="colorFlagged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0,72%,51%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(0,72%,51%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(211,100%,50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(211,100%,50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Area type="monotone" dataKey="tenders" stroke="hsl(211,100%,50%)" fill="url(#colorTotal)" strokeWidth={2} name="Total" />
              <Area type="monotone" dataKey="flagged" stroke="hsl(0,72%,51%)" fill="url(#colorFlagged)" strokeWidth={2} name="Flagged" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dashboardStats.riskDistribution}>
              <XAxis dataKey="range" tick={{ fontSize: 10 }} stroke="hsl(220,10%,46%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Tenders">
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
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5 lg:col-span-1">
          <h3 className="text-sm font-semibold text-foreground mb-4">Risk by Department</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={dashboardStats.riskByDepartment} dataKey="flagged" nameKey="dept" cx="50%" cy="50%" outerRadius={80} innerRadius={45} strokeWidth={2} stroke="hsl(0,0%,100%)">
                {dashboardStats.riskByDepartment.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {dashboardStats.riskByDepartment.map((d, i) => (
              <span key={d.dept} className="text-[10px] flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {d.dept}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card rounded-xl p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {mockAlerts.slice(0, 5).map(alert => (
              <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  alert.type === "high" ? "bg-destructive animate-pulse-glow" :
                  alert.type === "medium" ? "bg-warning" : "bg-success"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground">{alert.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{alert.description}</p>
                </div>
                <span className="text-[10px] text-muted-foreground flex-shrink-0">
                  {new Date(alert.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
