import { useState } from "react";
import { motion } from "framer-motion";
import { mockTenders, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronRight, Filter } from "lucide-react";

const TenderExplorer = () => {
  const [search, setSearch] = useState("");
  const [selectedTender, setSelectedTender] = useState<string | null>(null);

  const filtered = mockTenders.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.refNo.toLowerCase().includes(search.toLowerCase()) ||
    t.department.toLowerCase().includes(search.toLowerCase())
  );

  const detail = mockTenders.find(t => t.id === selectedTender);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tender Explorer</h1>
        <p className="text-sm text-muted-foreground">Search and analyze government tenders with AI risk scoring</p>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tenders by name, ref no, or department..."
            className="pl-10 bg-card border-border"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="px-4 py-2 rounded-lg bg-secondary text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* List */}
        <div className="lg:col-span-2 space-y-2">
          {filtered.map((tender, i) => (
            <motion.div
              key={tender.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelectedTender(tender.id)}
              className={`glass-card rounded-xl p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                selectedTender === tender.id ? "ring-2 ring-primary/40" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono text-muted-foreground">{tender.refNo}</span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">{tender.status}</Badge>
                  </div>
                  <p className="text-sm font-medium text-foreground line-clamp-1">{tender.title}</p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
                    <span>{tender.department}</span>
                    <span>•</span>
                    <span>{tender.state}</span>
                    <span>•</span>
                    <span className="font-medium text-foreground">{formatINR(tender.value)}</span>
                    <span>•</span>
                    <span>{tender.bidsReceived} bids</span>
                  </div>
                  {tender.riskFlags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {tender.riskFlags.slice(0, 2).map((flag, i) => (
                        <span key={i} className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">{flag}</span>
                      ))}
                      {tender.riskFlags.length > 2 && (
                        <span className="text-[10px] text-muted-foreground">+{tender.riskFlags.length - 2} more</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <RiskBadge score={tender.riskScore} />
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {detail ? (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-xl p-5 sticky top-24 space-y-4">
              <div>
                <RiskBadge score={detail.riskScore} size="md" />
                <h3 className="text-sm font-semibold text-foreground mt-3">{detail.title}</h3>
                <p className="text-[10px] font-mono text-muted-foreground mt-1">{detail.refNo}</p>
              </div>
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between"><span className="text-muted-foreground">Department</span><span className="font-medium">{detail.department}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">State</span><span className="font-medium">{detail.state}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Estimated Value</span><span className="font-medium">{formatINR(detail.value)}</span></div>
                {detail.awardedAmount && <div className="flex justify-between"><span className="text-muted-foreground">Awarded Amount</span><span className="font-medium text-destructive">{formatINR(detail.awardedAmount)}</span></div>}
                {detail.awardedTo && <div className="flex justify-between"><span className="text-muted-foreground">Awarded To</span><span className="font-medium">{detail.awardedTo}</span></div>}
                <div className="flex justify-between"><span className="text-muted-foreground">Bids Received</span><span className="font-medium">{detail.bidsReceived}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Published</span><span className="font-medium">{detail.publishedDate}</span></div>
              </div>

              {detail.riskFlags.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-destructive mb-2">⚠ Risk Flags</h4>
                  <div className="space-y-1.5">
                    {detail.riskFlags.map((flag, i) => (
                      <div key={i} className="text-[11px] text-destructive/80 bg-destructive/5 p-2 rounded-lg">{flag}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Meter */}
              <div>
                <h4 className="text-xs font-semibold text-foreground mb-2">Risk Meter</h4>
                <div className="h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${detail.riskScore * 100}%`,
                      background: detail.riskScore >= 0.8 ? 'var(--gradient-danger)' :
                                  detail.riskScore >= 0.6 ? 'var(--gradient-warning)' :
                                  'var(--gradient-success)'
                    }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">{(detail.riskScore * 100).toFixed(0)}% fraud probability</p>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card rounded-xl p-8 text-center">
              <Search className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">Select a tender to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TenderExplorer;
