import { Sidebar } from "@/components/layout/Sidebar";
import { StatCard } from "@/components/dashboard/StatCard";
import { TradeList } from "@/components/dashboard/TradeList";
import { Activity, AlertTriangle, CheckCircle2, DollarSign } from "lucide-react";
import bgImage from "@/assets/fintech-bg.png";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground flex font-sans selection:bg-primary/30">
      <Sidebar />
      
      <main className="flex-1 ml-16 md:ml-64 transition-all duration-300 relative">
        {/* Abstract Header Background */}
        <div className="absolute top-0 left-0 w-full h-64 overflow-hidden z-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
            <img src={bgImage} alt="" className="w-full h-full object-cover grayscale contrast-125" />
        </div>

        <div className="relative z-10 p-4 md:p-8 max-w-7xl mx-auto space-y-8">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Operational Cockpit</h1>
                    <p className="text-muted-foreground mt-1">Unified view of Front, Middle, and Back office lifecycles.</p>
                </div>
                <div className="flex items-center gap-3">
                     <span className="flex items-center text-xs text-muted-foreground bg-card/50 px-3 py-1 rounded-full border border-border backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse mr-2" />
                        System Status: Operational
                     </span>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="Intraday Volume" 
                    value="$142.5M" 
                    change="+12.5%" 
                    trend="up" 
                    icon={DollarSign} 
                />
                <StatCard 
                    title="Active Trades" 
                    value="1,248" 
                    change="+34" 
                    trend="up" 
                    icon={Activity} 
                />
                <StatCard 
                    title="STP Rate" 
                    value="98.2%" 
                    change="-0.5%" 
                    trend="down" 
                    icon={CheckCircle2} 
                    variant="success"
                />
                <StatCard 
                    title="Breaks & Exceptions" 
                    value="12" 
                    change="+2" 
                    trend="down" 
                    icon={AlertTriangle} 
                    variant="alert" 
                />
            </div>

            {/* Main Content Area */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold tracking-tight">Trade Blotter</h2>
                </div>
                <TradeList />
            </div>
        </div>
      </main>
    </div>
  );
}
