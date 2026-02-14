import { Trade, LifecycleStatus } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Check, AlertTriangle, X, Clock, Loader2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

interface TradeTimelineProps {
  trade: Trade;
}

function StatusNode({ status, label, subLabel }: { status: LifecycleStatus; label: string; subLabel?: string }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'completed': return "bg-success border-success text-success-foreground shadow-[0_0_10px_hsl(var(--success)/0.3)]";
      case 'failed': return "bg-destructive border-destructive text-destructive-foreground shadow-[0_0_10px_hsl(var(--destructive)/0.3)]";
      case 'warning': return "bg-warning border-warning text-warning-foreground shadow-[0_0_10px_hsl(var(--warning)/0.3)]";
      case 'in-progress': return "bg-primary border-primary text-primary-foreground animate-pulse shadow-[0_0_10px_hsl(var(--primary)/0.3)]";
      default: return "bg-muted border-muted-foreground/30 text-muted-foreground";
    }
  };

  const getStatusIcon = (s: string) => {
    switch (s) {
      case 'completed': return <Check className="w-3 h-3" />;
      case 'failed': return <X className="w-3 h-3" />;
      case 'warning': return <AlertTriangle className="w-3 h-3" />;
      case 'in-progress': return <Loader2 className="w-3 h-3 animate-spin" />;
      default: return <div className="w-2 h-2 rounded-full bg-current opacity-50" />;
    }
  };

  return (
    <div className="flex flex-col items-center group relative z-10">
       <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={cn(
              "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300",
              getStatusColor(status.state)
            )}>
              {getStatusIcon(status.state)}
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="bg-popover border-border text-popover-foreground">
            <p className="font-semibold text-xs">{label}</p>
            <p className="text-xs text-muted-foreground capitalize">Status: {status.state}</p>
            {status.timestamp && <p className="text-[10px] text-muted-foreground font-mono">{status.timestamp}</p>}
            {status.details && <p className="text-[10px] text-destructive mt-1 max-w-[150px]">{status.details}</p>}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      
      <div className="absolute top-8 opacity-70 group-hover:opacity-100 transition-opacity flex flex-col items-center w-20 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

function Connector({ status }: { status: LifecycleStatus['state'] }) {
  return (
    <div className={cn(
      "h-[2px] flex-1 mx-2 relative top-[-10px]",
      status === 'completed' ? "bg-success" : "bg-border"
    )} />
  );
}

export function TradeTimeline({ trade }: TradeTimelineProps) {
  return (
    <div className="w-full py-4">
      {/* Stages Labels */}
      <div className="flex justify-between mb-4 text-xs font-mono text-muted-foreground uppercase tracking-widest border-b border-border/50 pb-2">
        <span className="w-1/3 text-center">Front Office</span>
        <span className="w-1/3 text-center">Middle Office</span>
        <span className="w-1/3 text-center">Back Office</span>
      </div>

      <div className="flex items-center justify-between px-4 mt-6">
        {/* FO */}
        <StatusNode status={trade.frontOffice.capture} label="Capture" />
        <Connector status={trade.frontOffice.capture.state} />
        <StatusNode status={trade.frontOffice.booking} label="Booking" />
        <Connector status={trade.frontOffice.booking.state} />
        <StatusNode status={trade.frontOffice.confirmation} label="Confirm" />
        
        {/* Bridge */}
        <div className="h-[2px] w-8 mx-2 bg-border relative top-[-10px] opacity-30" />

        {/* MO */}
        <StatusNode status={trade.middleOffice.validation} label="Validate" />
        <Connector status={trade.middleOffice.validation.state} />
        <StatusNode status={trade.middleOffice.riskCheck} label="Risk" />
        <Connector status={trade.middleOffice.riskCheck.state} />
        <StatusNode status={trade.middleOffice.enrichment} label="Enrich" />

         {/* Bridge */}
         <div className="h-[2px] w-8 mx-2 bg-border relative top-[-10px] opacity-30" />

        {/* BO */}
        <StatusNode status={trade.backOffice.matching} label="Match" />
        <Connector status={trade.backOffice.matching.state} />
        <StatusNode status={trade.backOffice.settlement} label="Settle" />
        <Connector status={trade.backOffice.settlement.state} />
        <StatusNode status={trade.backOffice.reconciliation} label="Rec" />
      </div>
    </div>
  );
}
