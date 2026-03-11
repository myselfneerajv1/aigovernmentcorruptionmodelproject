import { motion } from "framer-motion";
import { mockAlerts } from "@/data/mockData";
import { FileText, Download, Calendar, Filter, FileSpreadsheet, File } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Reports = () => {
  const [generating, setGenerating] = useState(false);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [downloadedId, setDownloadedId] = useState<number | null>(null);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  const handleDownload = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingId(id);
    
    // Simulate network request
    setTimeout(() => {
        setDownloadingId(null);
        setDownloadedId(id);
        
        // Reset success state after 2 seconds
        setTimeout(() => {
            setDownloadedId(null);
        }, 2000);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground">Generate and download red-flag reports with evidence</p>
      </div>

      {/* Report Generator */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Generate Report</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Report Type</label>
            <select className="w-full h-10 rounded-lg bg-secondary border-none px-3 text-sm">
              <option>Red Flag Summary</option>
              <option>Vendor Risk Assessment</option>
              <option>Tender Analysis</option>
              <option>Money Trail Report</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Date Range</label>
            <div className="flex items-center gap-2">
              <Input type="date" className="bg-secondary border-none text-sm" defaultValue="2026-01-01" />
              <span className="text-muted-foreground text-xs">to</span>
              <Input type="date" className="bg-secondary border-none text-sm" defaultValue="2026-03-11" />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Department</label>
            <select className="w-full h-10 rounded-lg bg-secondary border-none px-3 text-sm">
              <option>All Departments</option>
              <option>MoRTH</option>
              <option>NHAI</option>
              <option>MoR</option>
              <option>MoP</option>
              <option>MoC</option>
              <option>MeitY</option>
              <option>MHA</option>
              <option>MoHUA</option>
              <option>MoRD</option>
              <option>MoE</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {generating ? "Generating..." : "Generate Report"}
        </button>
      </motion.div>

      {/* Previous Reports */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Recent Reports</h3>
        <div className="space-y-2">
          {[
            { name: "Red Flag Summary - March 2026", date: "2026-03-10", type: "PDF", size: "2.4 MB", alerts: 47 },
            { name: "Vendor Risk Assessment Q1 2026", date: "2026-03-01", type: "Excel", size: "5.1 MB", alerts: 156 },
            { name: "Money Trail Analysis - Bihar PMGSY", date: "2026-02-28", type: "PDF", size: "1.8 MB", alerts: 12 },
            { name: "Tender Analysis - UP Schools Phase 45", date: "2026-02-15", type: "PDF", size: "3.2 MB", alerts: 8 },
            { name: "Annual Corruption Risk Report 2025", date: "2026-01-05", type: "PDF", size: "12.7 MB", alerts: 342 },
          ].map((report, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass-card rounded-xl p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                  {report.type === "PDF" ? <File className="w-5 h-5 text-destructive" /> : <FileSpreadsheet className="w-5 h-5 text-success" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{report.name}</p>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-0.5">
                    <Calendar className="w-3 h-3" />{report.date}
                    <span>•</span>
                    <span>{report.size}</span>
                    <span>•</span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">{report.alerts} alerts</Badge>
                  </div>
                </div>
              </div>
              <button 
                onClick={(e) => handleDownload(i, e)}
                disabled={downloadingId === i || downloadedId === i}
                className={`p-2 rounded-lg transition-all flex items-center justify-center min-w-[36px] min-h-[36px] ${
                    downloadedId === i ? 'bg-success/20 text-success hover:bg-success/30' :
                    downloadingId === i ? 'bg-secondary text-primary' : 
                    'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
                title="Download Report"
              >
                  {downloadingId === i ? (
                      <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  ) : downloadedId === i ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  ) : (
                      <Download className="w-4 h-4 text-muted-foreground" />
                  )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
