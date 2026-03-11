import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockVendors, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, AlertTriangle, Users, MapPin, Target, Landmark, FileText, ChevronDown } from "lucide-react";

type VendorFilter = "all" | "shell" | "high-risk";

const VendorWatch = () => {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<VendorFilter>("all");

  const filtered = useMemo(() => {
    let result = mockVendors.filter(v =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.state.toLowerCase().includes(search.toLowerCase()) ||
      v.cin.toLowerCase().includes(search.toLowerCase())
    );

    if (filter === "shell") result = result.filter(v => v.isShellCompany);
    if (filter === "high-risk") result = result.filter(v => v.riskScore >= 0.7);

    return result.sort((a, b) => b.riskScore - a.riskScore);
  }, [search, filter]);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vendor Watchlist</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor corporate networks, shell company indicators, and political exposure</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 bg-secondary/30 p-2 rounded-xl border border-border/50">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search vendors by name, state, or CIN..." 
            className="pl-10 bg-card border-none shadow-sm" 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
        </div>
        <div className="flex bg-card p-1 rounded-lg border border-border shadow-sm">
            <button 
                onClick={() => setFilter("all")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === "all" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"}`}
            >
                All Vendors
            </button>
            <button 
                onClick={() => setFilter("high-risk")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1 ${filter === "high-risk" ? "bg-amber-500/20 text-amber-500 shadow-sm" : "text-muted-foreground hover:bg-secondary"}`}
            >
                High Risk <span className="hidden sm:inline">(&ge;70%)</span>
            </button>
            <button 
                onClick={() => setFilter("shell")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1 ${filter === "shell" ? "bg-destructive text-destructive-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"}`}
            >
                <Target className="w-3 h-3" /> Shell Entities
            </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                <Building2 className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">Tracked</span>
            </div>
            <p className="text-xl font-bold text-foreground">{mockVendors.length}</p>
        </div>
        <div className="glass-card rounded-xl p-4 flex flex-col justify-center border-destructive/20 bg-destructive/5 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1 text-destructive">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">Shell Entities</span>
            </div>
            <p className="text-xl font-bold text-destructive">{mockVendors.filter(v => v.isShellCompany).length}</p>
            <div className="absolute right-[-10px] bottom-[-10px] opacity-10"><Target className="w-16 h-16 text-destructive" /></div>
        </div>
        <div className="glass-card rounded-xl p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                <FileText className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">Avg Contracts</span>
            </div>
            <p className="text-xl font-bold text-foreground">
                {(mockVendors.reduce((acc, v) => acc + v.totalContracts, 0) / mockVendors.length).toFixed(1)}
            </p>
        </div>
        <div className="glass-card rounded-xl p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                <Landmark className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">PEP Linked</span>
            </div>
            <p className="text-xl font-bold text-amber-500">
                {mockVendors.filter(v => v.politicalLinks.length > 0).length}
            </p>
        </div>
      </div>

      {/* Vendor List */}
      <div className="space-y-3 pb-10">
        <AnimatePresence>
            {filtered.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-xl p-12 text-center border-dashed border-2">
                    <Building2 className="w-10 h-10 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-base font-semibold text-foreground">No vendors found</h3>
                    <p className="text-sm text-muted-foreground mt-1 text-balance">No vendors match your current search and filter criteria.</p>
                </motion.div>
            ) : (
                filtered.map((vendor, i) => (
                <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, delay: i * 0.05 }}
                    key={vendor.id}
                    className={`glass-card rounded-xl overflow-hidden transition-all duration-200 ${expanded === vendor.id ? 'shadow-lg border-primary/30 ring-1 ring-primary/20' : 'hover:border-border'}`}
                >
                    {/* Header Row */}
                    <div
                    className="p-4 sm:px-5 sm:py-4 cursor-pointer hover:bg-secondary/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    onClick={() => setExpanded(expanded === vendor.id ? null : vendor.id)}
                    >
                        <div className="flex items-start gap-3 sm:gap-4 flex-1">
                            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-inner ${vendor.isShellCompany ? 'gradient-danger' : 'bg-secondary border border-border'}`}>
                                <Building2 className={`w-5 h-5 ${vendor.isShellCompany ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                            </div>
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h3 className="text-sm sm:text-base font-bold text-foreground truncate">{vendor.name}</h3>
                                    {vendor.isShellCompany && <Badge variant="destructive" className="text-[10px] px-1.5 py-0 shadow-sm animate-pulse-glow">Shell Entity</Badge>}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {vendor.state}</span>
                                    <span className="hidden sm:inline">•</span>
                                    <span className="font-mono bg-background px-1 rounded border border-border/50">CIN: {vendor.cin}</span>
                                </div>
                                {vendor.flags.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                                    {vendor.flags.map((flag, idx) => (
                                        <span key={idx} className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-full border border-destructive/20">{flag}</span>
                                    ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 ml-[52px] sm:ml-0">
                            <RiskBadge score={vendor.riskScore} size="md" />
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <span className="sm:hidden font-medium">Details</span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded === vendor.id ? 'rotate-180 text-primary' : ''}`} />
                            </div>
                        </div>
                    </div>

                    {/* Detailed Expanded View */}
                    <AnimatePresence>
                        {expanded === vendor.id && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }} 
                            animate={{ height: "auto", opacity: 1 }} 
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-border bg-secondary/10 overflow-hidden"
                        >
                            <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs border-b border-border/50">
                            
                                {/* Corporate Stats */}
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" /> Performance</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="bg-card p-2 rounded-lg border border-border">
                                                <p className="text-muted-foreground text-[10px]">Contracts Won</p>
                                                <p className="text-sm font-bold text-foreground mt-0.5">{vendor.totalContracts}</p>
                                            </div>
                                            <div className="bg-card p-2 rounded-lg border border-border">
                                                <p className="text-muted-foreground text-[10px]">Total Value</p>
                                                <p className="text-sm font-bold text-primary mt-0.5">{formatINR(vendor.totalValue).replace('₹', '')}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground text-[10px] uppercase tracking-wider mb-1">Registration Details</h4>
                                        <p className="text-muted-foreground font-mono">{vendor.registrationDate}</p>
                                        <p className="text-muted-foreground mt-1 max-w-[200px] leading-relaxed">{vendor.address}</p>
                                    </div>
                                </div>

                                {/* Directors */}
                                <div>
                                    <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Board of Directors</h4>
                                    <ul className="space-y-2">
                                        {vendor.directors.map((d, idx) => (
                                            <li key={d} className="flex items-center gap-2 group cursor-default">
                                                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 border border-border group-hover:bg-primary/10 transition-colors">
                                                    <span className="text-[10px] font-medium text-muted-foreground group-hover:text-primary">{d.charAt(0)}</span>
                                                </div>
                                                <span className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">{d}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Political Connections */}
                                <div>
                                    <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5"><Landmark className="w-3.5 h-3.5" /> Political Exposure (PEP)</h4>
                                    {vendor.politicalLinks.length > 0 ? (
                                        <ul className="space-y-2">
                                            {vendor.politicalLinks.map((p, idx) => (
                                            <li key={idx} className="bg-destructive/10 border border-destructive/20 p-2 rounded-lg text-destructive font-medium flex items-start gap-1.5">
                                                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                                <span className="leading-tight text-[11px]">{p}</span>
                                            </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <div className="bg-success/10 border border-success/20 p-2.5 rounded-lg flex items-start gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-success mt-1 shrink-0" />
                                            <p className="text-muted-foreground text-[11px] leading-relaxed">No direct links to politically exposed persons detected in our database.</p>
                                        </div>
                                    )}
                                </div>

                                {/* Network View CTA */}
                                <div className="flex flex-col justify-center items-center bg-card rounded-xl border border-border p-4 text-center">
                                    <Target className="w-8 h-8 text-primary/40 mb-2" />
                                    <p className="text-[11px] text-muted-foreground mb-3">Analyze this vendor's complete transactional network and sub-contractor flows.</p>
                                    <button className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground text-xs font-semibold py-2 rounded-lg transition-colors border border-border">
                                        View in Money Trail
                                    </button>
                                </div>

                            </div>
                        </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
                ))
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VendorWatch;
