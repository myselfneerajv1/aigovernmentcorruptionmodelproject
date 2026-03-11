import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockTenders, formatINR, Tender } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronRight, Filter, ArrowUpDown, Bot, AlertCircle } from "lucide-react";

type SortOption = "risk-desc" | "value-desc" | "date-desc";

const TenderExplorer = () => {
  const [search, setSearch] = useState("");
  const [selectedTender, setSelectedTender] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("risk-desc");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const detail = mockTenders.find(t => t.id === selectedTender);

  const filteredAndSorted = useMemo(() => {
    let result = mockTenders.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.refNo.toLowerCase().includes(search.toLowerCase()) ||
      t.department.toLowerCase().includes(search.toLowerCase())
    );

    if (filterStatus !== "all") {
      result = result.filter(t => t.status === filterStatus);
    }

    return result.sort((a, b) => {
      switch (sortBy) {
        case "risk-desc": return b.riskScore - a.riskScore;
        case "value-desc": return b.value - a.value;
        case "date-desc": return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
        default: return 0;
      }
    });
  }, [search, sortBy, filterStatus]);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tender Explorer</h1>
          <p className="text-sm text-muted-foreground mt-1">Search and analyze government tenders with AI risk scoring</p>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-secondary/50 font-mono text-xs shadow-sm">
                {filteredAndSorted.length} Tenders Found
            </Badge>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tenders by name, ref no, or department..."
            className="pl-10 bg-card border-border shadow-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
            <select 
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm font-medium text-foreground outline-none shadow-sm focus:ring-2 focus:ring-primary/20 appearance-none min-w-[130px]"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
            >
                <option value="all">All Status</option>
                <option value="flagged">🚨 Flagged</option>
                <option value="open">🟢 Open</option>
                <option value="awarded">✅ Awarded</option>
            </select>
            
            <select 
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm font-medium text-foreground outline-none shadow-sm focus:ring-2 focus:ring-primary/20 appearance-none min-w-[150px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
                <option value="risk-desc">Highest Risk First</option>
                <option value="value-desc">Highest Value First</option>
                <option value="date-desc">Newest First</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredAndSorted.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card rounded-xl p-12 text-center flex flex-col items-center justify-center border-dashed border-2">
                    <Search className="w-10 h-10 text-muted-foreground/50 mb-4" />
                    <h3 className="text-base font-semibold text-foreground">No matching tenders</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-sm">Try adjusting your search terms or clearing your filters to see more results.</p>
                    <button onClick={() => { setSearch(""); setFilterStatus("all"); }} className="mt-4 px-4 py-2 bg-secondary text-secondary-foreground text-sm font-medium rounded-lg hover:bg-secondary/80 transition-colors">
                        Clear all filters
                    </button>
                </motion.div>
            ) : (
                filteredAndSorted.map((tender, i) => (
                    <motion.div
                    layout
                    key={tender.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedTender(tender.id)}
                    className={`glass-card rounded-xl p-4 sm:p-5 cursor-pointer transition-all duration-200 hover:bg-secondary/30 ${
                        selectedTender === tender.id ? "ring-2 ring-primary bg-secondary/10 shadow-md" : "border border-border/50 hover:border-border"
                    }`}
                    >
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[10px] font-mono text-muted-foreground bg-background px-1.5 py-0.5 rounded border border-border">{tender.refNo}</span>
                            <Badge variant={tender.status === 'flagged' ? 'destructive' : tender.status === 'awarded' ? 'default' : 'secondary'} className="text-[10px] px-1.5 py-0 uppercase tracking-wider">{tender.status}</Badge>
                        </div>
                        <p className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{tender.title}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-muted-foreground">
                            <span className="flex items-center gap-1 font-medium bg-secondary/50 px-2 py-0.5 rounded">{tender.department}</span>
                            <span>•</span>
                            <span>{tender.state}</span>
                            <span>•</span>
                            <span className="font-semibold text-foreground">{formatINR(tender.value)}</span>
                            <span>•</span>
                            <span>{tender.bidsReceived} bids</span>
                        </div>
                        {tender.riskFlags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-3">
                            {tender.riskFlags.slice(0, 2).map((flag, i) => (
                                <span key={i} className="text-[10px] bg-destructive/10 border border-destructive/20 text-destructive px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <AlertCircle className="w-2.5 h-2.5" />{flag}
                                </span>
                            ))}
                            {tender.riskFlags.length > 2 && (
                                <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">+{tender.riskFlags.length - 2} more flags</span>
                            )}
                            </div>
                        )}
                        </div>
                        <div className="flex flex-col items-end gap-3 justify-between h-full">
                        <RiskBadge score={tender.riskScore} />
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${selectedTender === tender.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'}`}>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                        </div>
                    </div>
                    </motion.div>
                ))
            )}
          </AnimatePresence>
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {detail ? (
            <motion.div key={detail.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-xl p-5 sticky top-24 space-y-5 border-border/60 shadow-lg">
              
              <div className="pb-4 border-b border-border/50">
                <div className="flex justify-between items-start mb-3">
                    <RiskBadge score={detail.riskScore} size="md" />
                    <Badge variant="outline">{new Date(detail.publishedDate).toLocaleDateString()}</Badge>
                </div>
                <h3 className="text-base font-bold text-foreground leading-tight">{detail.title}</h3>
                <p className="text-[10px] font-mono text-muted-foreground mt-2 break-all">{detail.refNo}</p>
              </div>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center"><span className="text-muted-foreground">Department</span><span className="font-semibold text-foreground bg-secondary/50 px-2 py-1 rounded">{detail.department}</span></div>
                <div className="flex justify-between items-center"><span className="text-muted-foreground">Location</span><span className="font-medium">{detail.state}</span></div>
                <div className="flex justify-between items-center"><span className="text-muted-foreground">Estimated Value</span><span className="font-bold text-sm tracking-tight">{formatINR(detail.value)}</span></div>
                {detail.awardedAmount && <div className="flex justify-between items-center"><span className="text-muted-foreground">Awarded Amount</span><span className="font-bold text-sm text-destructive tracking-tight">{formatINR(detail.awardedAmount)}</span></div>}
                {detail.awardedAmount && <div className="flex justify-between items-center"><span className="text-muted-foreground">Variance</span><span className="font-medium text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">+ {(((detail.awardedAmount - detail.value) / detail.value) * 100).toFixed(1)}%</span></div>}
                {detail.awardedTo && <div className="flex justify-between items-center"><span className="text-muted-foreground">Awarded To</span><span className="font-medium underline decoration-primary/30 decoration-2 underline-offset-2 cursor-pointer hover:text-primary transition-colors">{detail.awardedTo}</span></div>}
                <div className="flex justify-between items-center"><span className="text-muted-foreground">Bids Received</span><span className="font-mono bg-secondary px-2 py-0.5 rounded">{detail.bidsReceived}</span></div>
              </div>

              {/* AI Reasoning Section */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mt-2">
                 <div className="flex items-center gap-2 mb-3">
                    <Bot className="w-4 h-4 text-primary" />
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider">AI Rationale</h4>
                 </div>
                 {detail.riskFlags.length > 0 ? (
                     <div className="space-y-2.5">
                        <p className="text-xs text-foreground/80 leading-relaxed">
                            SatyaTrack NLP and GNN ensemble models have flagged this tender due to <strong className="text-destructive font-semibold">{detail.riskFlags.length} critical anomalies</strong> detected in the metadata and bidding patterns.
                        </p>
                        <ul className="space-y-2 mt-2">
                        {detail.riskFlags.map((flag, i) => (
                            <li key={i} className="text-[11px] text-destructive flex items-start gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                <span>{flag}</span>
                            </li>
                        ))}
                        </ul>
                     </div>
                 ) : (
                     <p className="text-xs text-success leading-relaxed flex items-center gap-1.5">
                         <span className="w-1.5 h-1.5 rounded-full bg-success inline-block"></span>
                         No significant risk patterns detected. Vendor selection process appears standard.
                     </p>
                 )}
              </div>

              {/* Risk Meter */}
              <div className="pt-2">
                <div className="flex justify-between items-end mb-1.5">
                    <h4 className="text-xs font-semibold text-foreground">Probability of Fraud</h4>
                    <span className="text-sm font-bold font-mono">{(detail.riskScore * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${detail.riskScore * 100}%`,
                      background: detail.riskScore >= 0.8 ? 'var(--gradient-danger)' :
                                  detail.riskScore >= 0.6 ? 'var(--gradient-warning)' :
                                  'var(--gradient-success)'
                    }}
                  />
                </div>
                {detail.riskScore >= 0.8 && <p className="text-[10px] text-destructive mt-1.5 font-medium text-right">Requires manual compliance audit immediately.</p>}
              </div>

              <div className="pt-4 flex gap-2">
                  <button className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground text-xs font-semibold py-2.5 rounded-lg transition-colors border border-border">
                      Download PDF
                  </button>
                  <button className="flex-1 gradient-primary hover:opacity-90 text-primary-foreground text-xs font-semibold py-2.5 rounded-lg transition-opacity shadow-md shadow-primary/20">
                      View Documents
                  </button>
              </div>

            </motion.div>
          ) : (
            <div className="glass-card rounded-xl p-8 text-center sticky top-24 border-dashed border-2 flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="text-base font-semibold text-foreground">No Tender Selected</h3>
              <p className="text-sm text-muted-foreground mt-2 max-w-[250px]">Select a tender from the list to view its AI risk breakdown, participants, and historical data.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TenderExplorer;
