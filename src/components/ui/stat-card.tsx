import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  className
}: StatCardProps) {
  return (
    <Card className={cn("p-6 shadow-soft transition-smooth hover:shadow-crop", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline mt-2">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {subtitle && (
              <p className="ml-2 text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {trend && trendValue && (
            <div className="flex items-center mt-2">
              <span className={cn(
                "text-xs font-medium",
                trend === "up" && "text-success",
                trend === "down" && "text-destructive",
                trend === "neutral" && "text-muted-foreground"
              )}>
                {trend === "up" && "↑"} {trend === "down" && "↓"} {trendValue}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className="ml-4 p-2 rounded-lg bg-accent/10 text-accent-foreground">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}