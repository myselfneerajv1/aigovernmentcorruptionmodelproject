import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  score: number;
  showScore?: boolean;
  size?: "sm" | "md";
}

const RiskBadge = ({ score, showScore = true, size = "sm" }: RiskBadgeProps) => {
  const label = score >= 0.8 ? "Critical" : score >= 0.6 ? "High" : score >= 0.4 ? "Medium" : "Low";
  
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-semibold border",
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1",
        score >= 0.8 && "bg-destructive/10 text-destructive border-destructive/30",
        score >= 0.6 && score < 0.8 && "bg-warning/10 text-warning border-warning/30",
        score >= 0.4 && score < 0.6 && "bg-primary/10 text-primary border-primary/30",
        score < 0.4 && "bg-success/10 text-success border-success/30",
      )}
    >
      {label}{showScore && ` ${(score * 100).toFixed(0)}%`}
    </Badge>
  );
};

export default RiskBadge;
