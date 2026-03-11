import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "danger" | "success" | "warning";
  trend?: { value: number; label: string };
}

const StatCard = ({ title, value, subtitle, icon: Icon, variant = "default", trend }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center",
          variant === "primary" && "gradient-primary",
          variant === "danger" && "gradient-danger",
          variant === "success" && "gradient-success",
          variant === "warning" && "gradient-warning",
          variant === "default" && "bg-secondary",
        )}>
          <Icon className={cn(
            "w-5 h-5",
            variant === "default" ? "text-muted-foreground" : "text-primary-foreground"
          )} />
        </div>
        {trend && (
          <span className={cn(
            "text-xs font-medium px-2 py-0.5 rounded-full",
            trend.value > 0 ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"
          )}>
            {trend.value > 0 ? "↑" : "↓"} {Math.abs(trend.value)}% {trend.label}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{title}</p>
      {subtitle && <p className="text-[10px] text-muted-foreground mt-0.5">{subtitle}</p>}
    </motion.div>
  );
};

export default StatCard;
