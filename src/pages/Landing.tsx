import { motion } from "framer-motion";
import { Shield, BarChart3, GitBranch, Eye, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    { icon: BarChart3, title: "Real-time Risk Dashboard", desc: "Monitor 12,000+ tenders with AI-powered risk scoring and instant alerts." },
    { icon: GitBranch, title: "Money Trail Mapping", desc: "Visualize fund flows between vendors, politicians, and bank accounts." },
    { icon: Eye, title: "Shell Company Detection", desc: "Graph Neural Networks uncover hidden corporate networks and cartels." },
    { icon: Shield, title: "Automated Red Flags", desc: "BERT NLP detects restrictive clauses and price manipulation in tenders." },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-[0.03]" />
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-medium mb-6">
              <Shield className="w-3.5 h-3.5" /> AI-Powered Government Transparency Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-foreground leading-tight tracking-tight">
              Detect Corruption.
              <br />
              <span className="text-gradient">Protect Public Funds.</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
              SatyaTrack uses machine learning and graph analytics to monitor ₹47,320 Cr+ in government tenders, 
              detect fraud patterns, and ensure accountability across Indian governance.
            </p>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => navigate("/dashboard")}
                className="gradient-primary text-primary-foreground px-8 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
              >
                Open Dashboard <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-xl text-sm font-semibold hover:bg-accent transition-colors">
                View Demo
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {[
              { label: "Tenders Monitored", value: "12,847" },
              { label: "Flagged for Review", value: "1,893" },
              { label: "Amount at Risk", value: "₹47K Cr" },
              { label: "Shell Companies", value: "342" },
            ].map((stat, i) => (
              <div key={i} className="glass-card rounded-xl p-4 text-center">
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-foreground text-center mb-10">How SatyaTrack Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="glass-card rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <feat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-2">{feat.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Data Sources */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="glass-card rounded-xl p-8 text-center">
          <h3 className="text-lg font-bold text-foreground mb-4">Connected to Live Government Data</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["CPPP e-Procurement", "MCA21 Registry", "Election Commission", "MCX Commodities", "data.gov.in"].map(src => (
              <span key={src} className="flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full text-xs text-muted-foreground">
                <CheckCircle2 className="w-3 h-3 text-success" /> {src}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <p>SatyaTrack • AI Government Corruption Detection • Built for Transparent Governance 🇮🇳</p>
      </footer>
    </div>
  );
};

export default Landing;
