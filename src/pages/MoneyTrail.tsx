import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { mockGraphNodes, mockGraphEdges, formatINR } from "@/data/mockData";
import RiskBadge from "@/components/RiskBadge";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

const NODE_COLORS: Record<string, string> = {
  tender: "hsl(211,100%,50%)",
  vendor: "hsl(32,95%,44%)",
  person: "hsl(0,72%,51%)",
  bank: "hsl(142,71%,45%)",
  contract: "hsl(270,60%,55%)",
};

const NODE_RADIUS: Record<string, number> = {
  tender: 28,
  vendor: 24,
  person: 22,
  bank: 20,
  contract: 18,
};

const MoneyTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const nodesRef = useRef<Array<{ id: string; x: number; y: number; vx: number; vy: number }>>([]);

  const selectedNode = mockGraphNodes.find(n => n.id === selected);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width = canvas.offsetWidth * 2;
    const h = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);
    const cw = w / 2;
    const ch = h / 2;

    // Initialize positions
    if (nodesRef.current.length === 0) {
      nodesRef.current = mockGraphNodes.map((n, i) => ({
        id: n.id,
        x: cw / 2 + Math.cos(i * 2 * Math.PI / mockGraphNodes.length) * 160 + Math.random() * 40,
        y: ch / 2 + Math.sin(i * 2 * Math.PI / mockGraphNodes.length) * 140 + Math.random() * 40,
        vx: 0, vy: 0,
      }));
    }

    const nodes = nodesRef.current;

    const getNode = (id: string) => nodes.find(n => n.id === id);

    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, cw, ch);

      // Simple force simulation
      for (let iter = 0; iter < 3; iter++) {
        // Repulsion
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[j].x - nodes[i].x;
            const dy = nodes[j].y - nodes[i].y;
            const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
            const force = 800 / (dist * dist);
            nodes[i].vx -= dx / dist * force;
            nodes[i].vy -= dy / dist * force;
            nodes[j].vx += dx / dist * force;
            nodes[j].vy += dy / dist * force;
          }
        }
        // Attraction (edges)
        for (const edge of mockGraphEdges) {
          const s = getNode(edge.source);
          const t = getNode(edge.target);
          if (!s || !t) continue;
          const dx = t.x - s.x;
          const dy = t.y - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const force = (dist - 120) * 0.01;
          s.vx += dx / dist * force;
          s.vy += dy / dist * force;
          t.vx -= dx / dist * force;
          t.vy -= dy / dist * force;
        }
        // Center gravity
        for (const n of nodes) {
          n.vx += (cw / 2 - n.x) * 0.001;
          n.vy += (ch / 2 - n.y) * 0.001;
          n.vx *= 0.85;
          n.vy *= 0.85;
          n.x += n.vx;
          n.y += n.vy;
          n.x = Math.max(40, Math.min(cw - 40, n.x));
          n.y = Math.max(40, Math.min(ch - 40, n.y));
        }
      }

      // Draw edges
      for (const edge of mockGraphEdges) {
        const s = getNode(edge.source);
        const t = getNode(edge.target);
        if (!s || !t) continue;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = selected && (edge.source === selected || edge.target === selected)
          ? "hsl(211,100%,50%)" : "hsl(220,13%,85%)";
        ctx.lineWidth = selected && (edge.source === selected || edge.target === selected) ? 2 : 1;
        ctx.stroke();
        // Label
        const mx = (s.x + t.x) / 2;
        const my = (s.y + t.y) / 2;
        ctx.font = "9px Inter";
        ctx.fillStyle = "hsl(220,10%,55%)";
        ctx.textAlign = "center";
        ctx.fillText(edge.label.replace(/_/g, " "), mx, my - 4);
        if (edge.amount) {
          ctx.fillText(formatINR(edge.amount), mx, my + 8);
        }
      }

      // Draw nodes
      for (const pos of nodes) {
        const node = mockGraphNodes.find(n => n.id === pos.id);
        if (!node) continue;
        const r = NODE_RADIUS[node.type] || 20;
        const color = NODE_COLORS[node.type];
        const isSelected = pos.id === selected;

        // Glow
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, r + 6, 0, Math.PI * 2);
          ctx.fillStyle = color.replace(")", "/0.2)").replace("hsl", "hsla");
          ctx.fill();
        }

        // Circle
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = isSelected ? "hsl(0,0%,100%)" : "transparent";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.font = "bold 9px Inter";
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const words = node.label.split(" ");
        if (words.length <= 2) {
          ctx.fillText(node.label, pos.x, pos.y);
        } else {
          ctx.fillText(words.slice(0, 2).join(" "), pos.x, pos.y - 5);
          ctx.fillText(words.slice(2).join(" "), pos.x, pos.y + 7);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    // Click handler
    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let hit: string | null = null;
      for (const pos of nodes) {
        const node = mockGraphNodes.find(n => n.id === pos.id);
        const r = NODE_RADIUS[node?.type || "tender"] || 20;
        if (Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2) < r) {
          hit = pos.id;
          break;
        }
      }
      setSelected(hit);
    };
    canvas.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("click", handleClick);
    };
  }, [selected]);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Money Trail</h1>
        <p className="text-sm text-muted-foreground">Interactive network graph showing fund flows, vendor relationships, and political connections</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {Object.entries(NODE_COLORS).map(([type, color]) => (
          <span key={type} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="w-3 h-3 rounded-full" style={{ background: color }} />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Graph */}
        <div className="lg:col-span-3 glass-card rounded-xl overflow-hidden relative" style={{ height: 500 }}>
          <canvas ref={canvasRef} className="w-full h-full" />
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} className="w-8 h-8 bg-card rounded-lg shadow-sm flex items-center justify-center hover:bg-secondary transition-colors">
              <ZoomIn className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="w-8 h-8 bg-card rounded-lg shadow-sm flex items-center justify-center hover:bg-secondary transition-colors">
              <ZoomOut className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="w-8 h-8 bg-card rounded-lg shadow-sm flex items-center justify-center hover:bg-secondary transition-colors">
              <Maximize2 className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <p className="absolute bottom-3 left-3 text-[10px] text-muted-foreground">Click on nodes to view details • Drag to explore</p>
        </div>

        {/* Detail */}
        <div className="lg:col-span-1">
          {selectedNode ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full" style={{ background: NODE_COLORS[selectedNode.type] }} />
                <span className="text-[10px] font-medium uppercase text-muted-foreground">{selectedNode.type}</span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">{selectedNode.label}</h3>
              {selectedNode.riskScore !== undefined && <RiskBadge score={selectedNode.riskScore} size="md" />}
              
              <div>
                <h4 className="text-xs font-semibold text-foreground mb-2">Connections</h4>
                <div className="space-y-1.5">
                  {mockGraphEdges
                    .filter(e => e.source === selectedNode.id || e.target === selectedNode.id)
                    .map((e, i) => {
                      const otherId = e.source === selectedNode.id ? e.target : e.source;
                      const other = mockGraphNodes.find(n => n.id === otherId);
                      return (
                        <div key={i} className="text-[11px] p-2 bg-secondary/50 rounded-lg">
                          <span className="text-muted-foreground">{e.label.replace(/_/g, " ")}</span>
                          <span className="text-foreground font-medium"> → {other?.label}</span>
                          {e.amount && <span className="text-primary ml-1">({formatINR(e.amount)})</span>}
                        </div>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card rounded-xl p-8 text-center">
              <p className="text-sm text-muted-foreground">Click a node to explore connections</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoneyTrail;
