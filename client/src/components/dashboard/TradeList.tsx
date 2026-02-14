import { useState, Fragment } from "react";
import { Trade, mockTrades } from "@/lib/mockData";
import { TradeTimeline } from "./TradeTimeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { ChevronDown, ChevronRight, Search, Filter, AlertCircle, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function TradeList() {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const toggleRow = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const filteredTrades = mockTrades.filter(trade => 
    trade.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trade.counterparty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trade.trader.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Trade['status']) => {
    switch (status) {
      case 'Live': return "bg-success/20 text-success hover:bg-success/30 border-success/20";
      case 'Pending': return "bg-primary/20 text-primary hover:bg-primary/30 border-primary/20";
      case 'Rejected': return "bg-destructive/20 text-destructive hover:bg-destructive/30 border-destructive/20";
      case 'Settled': return "bg-muted text-muted-foreground hover:bg-muted/80 border-border";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-card p-4 rounded-lg border border-border">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search trades (ID, CP, Trader)..." 
            className="pl-8 bg-background border-border"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="border-border">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" className="border-border">
            Export
          </Button>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="w-[50px]"></TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider">Trade ID</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider">Product</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider">CPTY</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider text-right">Notional</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider">Status</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider">Exceptions</TableHead>
              <TableHead className="font-mono text-xs uppercase tracking-wider text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTrades.map((trade) => (
              <Fragment key={trade.id}>
                <TableRow 
                  className={cn(
                    "cursor-pointer transition-colors border-border hover:bg-muted/30",
                    expandedRows.has(trade.id) && "bg-muted/30"
                  )}
                  onClick={() => toggleRow(trade.id)}
                >
                  <TableCell>
                    {expandedRows.has(trade.id) ? 
                      <ChevronDown className="h-4 w-4 text-muted-foreground" /> : 
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    }
                  </TableCell>
                  <TableCell className="font-mono font-medium text-foreground">
                    <div className="flex items-center gap-2">
                       {trade.direction === 'Buy' ? 
                         <ArrowDownLeft className="w-3 h-3 text-success" /> : 
                         <ArrowUpRight className="w-3 h-3 text-destructive" />
                       }
                       {trade.id}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal bg-background/50 border-border">
                      {trade.productType}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{trade.counterparty}</TableCell>
                  <TableCell className="text-right font-mono text-muted-foreground">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: trade.currency, maximumFractionDigits: 0 }).format(trade.notional)}
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("border", getStatusColor(trade.status))}>
                      {trade.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {trade.exceptions.length > 0 ? (
                      <div className="flex items-center text-destructive text-xs font-medium animate-pulse">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {trade.exceptions.length} Break{trade.exceptions.length > 1 ? 's' : ''}
                      </div>
                    ) : (
                      <span className="text-muted-foreground/50 text-xs">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={(e) => {
                        e.stopPropagation();
                        // Open details sheet logic
                    }}>
                        <span className="sr-only">Open menu</span>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                
                {/* Expanded Details Row */}
                {expandedRows.has(trade.id) && (
                  <TableRow className="bg-muted/10 hover:bg-muted/10 border-b border-border">
                    <TableCell colSpan={8} className="p-0">
                      <div className="p-6 space-y-6 animate-in slide-in-from-top-2 duration-200">
                        {/* Timeline Visualization */}
                        <div className="bg-card/50 rounded-lg p-4 border border-border shadow-inner">
                           <h4 className="text-xs font-mono uppercase text-muted-foreground mb-4">Lifecycle Progression</h4>
                           <TradeTimeline trade={trade} />
                        </div>

                        {/* Detail Grid */}
                        <div className="grid grid-cols-3 gap-6">
                            <div className="space-y-1">
                                <h4 className="text-xs font-mono uppercase text-muted-foreground">Trade Details</h4>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <span className="text-muted-foreground">Trade Date:</span>
                                    <span className="font-mono">{new Date(trade.tradeDate).toLocaleDateString()}</span>
                                    <span className="text-muted-foreground">Value Date:</span>
                                    <span className="font-mono">{new Date(trade.valueDate).toLocaleDateString()}</span>
                                    <span className="text-muted-foreground">Trader:</span>
                                    <span>{trade.trader}</span>
                                </div>
                            </div>
                            
                            {trade.exceptions.length > 0 && (
                                <div className="col-span-2 bg-destructive/5 border border-destructive/20 rounded-md p-3">
                                    <h4 className="text-xs font-mono uppercase text-destructive mb-2 flex items-center">
                                        <AlertCircle className="w-3 h-3 mr-2" />
                                        Active Exceptions
                                    </h4>
                                    <div className="space-y-2">
                                        {trade.exceptions.map(ex => (
                                            <div key={ex.id} className="flex items-center justify-between text-sm bg-background/50 p-2 rounded border border-destructive/10">
                                                <span className="font-medium text-foreground">{ex.message}</span>
                                                <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive">{ex.stage} - {ex.type}</Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
