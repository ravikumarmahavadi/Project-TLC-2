import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  variant?: 'default' | 'alert' | 'success';
}

export function StatCard({ title, value, change, trend, icon: Icon, variant = 'default' }: StatCardProps) {
  return (
    <Card className={cn(
      "border-l-4 shadow-sm hover:shadow-md transition-all duration-200 bg-card/50 backdrop-blur-sm",
      variant === 'default' && "border-l-primary",
      variant === 'alert' && "border-l-destructive bg-destructive/5",
      variant === 'success' && "border-l-success"
    )}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
            <h3 className="text-2xl font-bold mt-2 text-foreground font-mono tabular-nums tracking-tight">{value}</h3>
          </div>
          <div className={cn(
            "p-2 rounded-lg",
            variant === 'default' && "bg-primary/10 text-primary",
            variant === 'alert' && "bg-destructive/10 text-destructive",
            variant === 'success' && "bg-success/10 text-success"
          )}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
        {change && (
          <div className="mt-4 flex items-center text-xs">
            <span className={cn(
              "font-medium",
              trend === 'up' && "text-success",
              trend === 'down' && "text-destructive",
              trend === 'neutral' && "text-muted-foreground"
            )}>
              {change}
            </span>
            <span className="text-muted-foreground ml-2">vs last hour</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
