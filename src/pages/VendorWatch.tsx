import { useState } from "react";
import { motion } from "framer-motion";
import { mockVendors, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, AlertTriangle, Users, MapPin } from "lucide-react";

const VendorWatch = () => {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = mockVendors.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Vendor Watch</h1>
        <p className="text-sm text-muted-foreground">Monitor vendor risk profiles, shell company indicators, and political connections</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search vendors..." className="pl-10 bg-card" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Stats */}
      <div className="flex gap-4">
        <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary" />
          <span className="text-xs"><span className="font-semibold">{mockVendors.length}</span> vendors tracked</span>
        </div>
        <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <span className="text-xs"><span className="font-semibold">{mockVendors.filter(v => v.isShellCompany).length}</span> shell companies</span>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((vendor, i) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card rounded-xl overflow-hidden"
          >
            <div
              className="p-4 cursor-pointer hover:bg-secondary/30 transition-colors"
              onClick={() => setExpanded(expanded === vendor.id ? null : vendor.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${vendor.isShellCompany ? 'gradient-danger' : 'bg-secondary'}`}>
                    <Building2 className={`w-5 h-5 ${vendor.isShellCompany ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{vendor.name}</h3>
                      {vendor.isShellCompany && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Shell Company</Badge>}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-0.5">
                      <MapPin className="w-3 h-3" />{vendor.state}
                      <span>•</span>
                      <span>CIN: {vendor.cin.slice(0, 10)}...</span>
                      <span>•</span>
                      <span>{vendor.totalContracts} contracts</span>
                      <span>•</span>
                      <span className="font-medium text-foreground">{formatINR(vendor.totalValue)}</span>
                    </div>
                  </div>
                </div>
                <RiskBadge score={vendor.riskScore} size="md" />
              </div>

              {vendor.flags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3 ml-[52px]">
                  {vendor.flags.map((flag, i) => (
                    <span key={i} className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">{flag}</span>
                  ))}
                </div>
              )}
            </div>

            {expanded === vendor.id && (
              <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="border-t border-border px-4 py-4 bg-secondary/20">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-1"><Users className="w-3 h-3" /> Directors</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      {vendor.directors.map(d => <li key={d}>• {d}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Political Links</h4>
                    {vendor.politicalLinks.length > 0 ? (
                      <ul className="space-y-1">
                        {vendor.politicalLinks.map(p => (
                          <li key={p} className="text-destructive">⚠ {p}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">No political links detected</p>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Registration</h4>
                    <p className="text-muted-foreground">{vendor.registrationDate}</p>
                    <p className="text-muted-foreground mt-1">{vendor.address}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Risk Meter</h4>
                    <div className="h-3 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{
                        width: `${vendor.riskScore * 100}%`,
                        background: vendor.riskScore >= 0.8 ? 'var(--gradient-danger)' : vendor.riskScore >= 0.6 ? 'var(--gradient-warning)' : 'var(--gradient-success)'
                      }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{(vendor.riskScore * 100).toFixed(0)}% risk score</p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default VendorWatch;
