import { motion } from "framer-motion";
import { Shield, BarChart3, GitBranch, Eye, ArrowRight, CheckCircle2, TrendingUp, AlertTriangle, Newspaper } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    { icon: BarChart3, title: "Real-time Risk Dashboard", desc: "Monitor 12,000+ tenders with AI-powered risk scoring and instant alerts." },
    { icon: GitBranch, title: "Money Trail Mapping", desc: "Visualize fund flows between vendors, politicians, and bank accounts." },
    { icon: Eye, title: "Shell Company Detection", desc: "Graph Neural Networks uncover hidden corporate networks and cartels." },
    { icon: Shield, title: "Automated Red Flags", desc: "BERT NLP detects restrictive clauses and price manipulation in tenders." },
  ];

  const recentNews = [
    { source: "The Hindu", headline: "ED conducts raids on Reliance Power in money laundering probe", date: "Mar 06, 2026", link: "#" },
    { source: "Millennium Post", headline: "CBI arrests Central Railway official in ₹40.5Cr tender bribery case", date: "Mar 10, 2026", link: "#" },
    { source: "NDTV", headline: "Special court sentences former state officials in massive land scam", date: "Mar 11, 2026", link: "#" },
    { source: "The Indian Express", headline: "Directorate of Enforcement attaches ₹120Cr assets in coal smuggling ring", date: "Mar 10, 2026", link: "#" }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pt-16 lg:pt-0">
      
      {/* Live News Ticker */}
      <div className="bg-destructive/10 border-b border-destructive/20 py-2 overflow-hidden flex items-center relative z-20 shrink-0">
        <div className="flex items-center gap-2 px-4 bg-background z-10 font-bold text-xs text-destructive shrink-0 h-full uppercase tracking-wider shadow-[10px_0_10px_-5px_rgba(0,0,0,0.5)]">
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse-glow" /> LIVE ALERTS
        </div>
        <div className="flex-1 overflow-hidden whitespace-nowrap pl-4">
            <motion.div 
                className="inline-block"
                animate={{ x: ["0%", "-100%"] }}
                transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            >
                <div className="flex inline-flex gap-8 px-4 text-xs font-medium text-foreground">
                    {recentNews.map((news, i) => (
                        <span key={i} className="flex items-center gap-2">
                            <span className="text-muted-foreground">[{news.date}]</span> 
                            <span className="text-destructive font-bold">{news.source}:</span> 
                            <span>{news.headline}</span>
                        </span>
                    ))}
                    {/* Duplicate for seamless scrolling */}
                    {recentNews.map((news, i) => (
                        <span key={`dup-${i}`} className="flex items-center gap-2">
                            <span className="text-muted-foreground">[{news.date}]</span> 
                            <span className="text-destructive font-bold">{news.source}:</span> 
                            <span>{news.headline}</span>
                        </span>
                    ))}
                </div>
            </motion.div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden flex-1 flex flex-col justify-center">
        {/* Abstract Background Design */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, var(--primary) 0%, transparent 50%), linear-gradient(0deg, transparent 24%, hsl(var(--foreground)) 25%, hsl(var(--foreground)) 26%, transparent 27%, transparent 74%, hsl(var(--foreground)) 75%, hsl(var(--foreground)) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, hsl(var(--foreground)) 25%, hsl(var(--foreground)) 26%, transparent 27%, transparent 74%, hsl(var(--foreground)) 75%, hsl(var(--foreground)) 76%, transparent 77%, transparent)', backgroundSize: '100% 100%, 40px 40px, 40px 40px' }} />
        
        <div className="max-w-[1400px] w-full mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center relative">
            
            {/* Text Content */}
            <motion.div 
                initial={{ opacity: 0, x: -30 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10"
            >
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold mb-6 uppercase tracking-wider backdrop-blur-sm shadow-inner group">
                <Shield className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" /> Central Vigilance System
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-foreground leading-[1.1] tracking-tight mb-6 text-balance">
                Detect Corruption.<br/>
                <span className="text-gradient">Protect Public Funds.</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-8">
                The Indian Government uses machine learning, NLP, and graph neural networks to actively monitor <strong className="text-foreground">₹47,320 Cr+</strong> in government tenders, exposing shell companies, bid-rigging cartels, and politically exposed networks.
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="gradient-primary text-primary-foreground px-8 py-3.5 rounded-xl justify-center text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all w-full sm:w-auto flex items-center gap-2 group"
                >
                    Launch Dashboard <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground px-4 py-2 bg-secondary/50 rounded-lg w-full sm:w-auto justify-center">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" /> Live Analysis Active
                </div>
                </div>
            </motion.div>

            {/* Visuals / Images */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                className="relative z-10 w-full aspect-square md:aspect-video lg:aspect-square max-w-2xl mx-auto"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent opacity-50 rounded-3xl -rotate-6 scale-105 blur-2xl" />
                <div className="relative w-full h-full rounded-2xl glass-card border border-border/50 shadow-2xl overflow-hidden group">
                    <img 
                        src="/indian_government_building.png" 
                        alt="Indian Government Building" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="glass-card bg-card/80 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-border shadow-lg">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-foreground flex items-center gap-2 text-sm sm:text-base"><AlertTriangle className="w-4 h-4 text-warning" /> Live Intervention</h3>
                                    <p className="text-xs text-muted-foreground mt-0.5">Asset Seizure Operation</p>
                                </div>
                                <span className="bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Classified</span>
                            </div>
                            <div className="relative h-24 sm:h-32 rounded-lg overflow-hidden border border-border mb-4">
                                <img 
                                    src="/cbi_raid_india.png" 
                                    alt="CBI Raid Scene" 
                                    className="absolute inset-0 w-full h-full object-cover saturate-50 contrast-125"
                                />
                                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                            </div>
                            <div className="grid grid-cols-2 gap-2 sm:gap-4">
                                <div className="bg-secondary/50 p-2 sm:p-3 rounded-lg border border-border/50 text-center">
                                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Target</p>
                                    <p className="font-bold text-foreground text-xs sm:text-sm truncate">Shell Co. Network A</p>
                                </div>
                                <div className="bg-destructive/10 p-2 sm:p-3 rounded-lg border border-destructive/20 text-center">
                                    <p className="text-[10px] sm:text-xs text-destructive uppercase tracking-wider font-semibold mb-1">Status</p>
                                    <p className="font-bold text-destructive text-xs sm:text-sm truncate">Assets Attached</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                    animate={{ y: [-5, 5, -5] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 glass-card bg-card p-4 rounded-xl shadow-xl border border-border hidden md:flex items-center gap-3"
                >
                    <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center text-warning shrink-0">
                        <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-foreground">Risk Score Spike</p>
                        <p className="text-[10px] font-medium text-muted-foreground">MoRTH Sub-contract</p>
                    </div>
                </motion.div>
                
                <motion.div 
                    animate={{ y: [5, -5, 5] }} 
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-6 -left-6 glass-card bg-card p-4 rounded-xl shadow-xl border border-border hidden md:flex items-center gap-3"
                >
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Newspaper className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-foreground">Intel Matched</p>
                        <p className="text-[10px] font-medium text-muted-foreground">News Entity Correlation</p>
                    </div>
                </motion.div>
            </motion.div>

        </div>
      </div>

      {/* Stats */}
      <div className="border-t border-b border-border bg-secondary/20">
          <div className="max-w-[1400px] mx-auto px-6 py-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ duration: 0.6 }} 
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
                {[
                { label: "Active Tenders Scanned", value: "12,847" },
                { label: "High-Risk Flags Raised", value: "1,893" },
                { label: "Public Funds Protected", value: "₹47K Cr" },
                { label: "Shell Entities Tracked", value: "342" },
                ].map((stat, i) => (
                <div key={i} className="text-center md:border-r border-border/50 last:border-0 px-4">
                    <p className="text-2xl lg:text-3xl font-black text-foreground mb-1">{stat.value}</p>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                </div>
                ))}
            </motion.div>
          </div>
      </div>

      {/* Features */}
      <div className="max-w-[1400px] mx-auto px-6 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Core Capabilities</h2>
            <h3 className="text-2xl md:text-3xl font-black text-foreground">Next-Gen System Infrastructure</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="glass-card bg-card/50 hover:bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all group hover:shadow-lg shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary group-hover:bg-primary/10 flex items-center justify-center mb-5 border border-border group-hover:border-primary/20 transition-colors">
                <feat.icon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-foreground mb-2 leading-tight">{feat.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Data Sources Integration Box */}
      <div className="max-w-[1400px] w-full mx-auto px-6 pb-20">
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 lg:p-12 text-center border-border relative overflow-hidden bg-secondary/10"
        >
          <div className="absolute inset-0 gradient-primary opacity-[0.02]" />
          <h3 className="text-xl font-bold text-foreground mb-2 relative z-10">Integrated Data Fabric</h3>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">Cross-referencing live datasets to build a complete transactional graph.</p>
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4 relative z-10">
            {["CPPP e-Procurement", "MCA21 Registry", "Election Commission of India", "Vahan/Sarathi", "GeM Portal", "Income Tax Dept", "data.gov.in"].map(src => (
              <span key={src} className="flex items-center gap-1.5 bg-card px-4 py-2 rounded-lg text-xs font-semibold text-muted-foreground border border-border shadow-sm hover:border-primary/30 hover:text-foreground cursor-default transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {src}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center bg-card mt-auto shrink-0">
        <div className="flex items-center justify-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-primary" />
            <span className="font-bold text-sm">Indian Government</span>
        </div>
        <p className="text-xs text-muted-foreground font-medium">AI-Driven Fraud Detection & Public Accountability Architecture 🇮🇳</p>
      </footer>
    </div>
  );
};

export default Landing;
