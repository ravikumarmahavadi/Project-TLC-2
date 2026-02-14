import { Link, useLocation } from "wouter";
import { LayoutDashboard, Activity, FileText, Settings, ShieldAlert, BarChart3, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Cockpit", href: "/" },
  { icon: Activity, label: "Live Trades", href: "/trades" },
  { icon: ShieldAlert, label: "Exceptions", href: "/exceptions" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: FileText, label: "Reports", href: "/reports" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="h-screen w-16 md:w-64 bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0 z-50 transition-all duration-300">
      <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold">
          OTC
        </div>
        <span className="ml-3 font-semibold text-lg hidden md:block tracking-tight text-sidebar-foreground">
          Lifecycle
        </span>
      </div>

      <nav className="flex-1 py-6 px-2 md:px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center px-2 py-2.5 rounded-md cursor-pointer transition-colors group relative",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                <span className={cn("ml-3 text-sm font-medium hidden md:block", isActive && "text-foreground")}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full md:hidden" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center justify-center md:justify-start text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          <span className="ml-3 text-sm font-medium hidden md:block">Settings</span>
        </div>
      </div>
    </div>
  );
}
