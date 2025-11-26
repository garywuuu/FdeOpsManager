import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Workflow, 
  Database, 
  Bot, 
  FileText, 
  Users, 
  Settings, 
  LogOut 
} from "lucide-react";
import { Link, useLocation } from "wouter";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/" },
    { icon: Workflow, label: "Workflows", href: "/workflows" },
    { icon: Database, label: "Data Pipelines", href: "/pipelines" },
    { icon: Bot, label: "Agent Evals", href: "/evals" },
    { icon: FileText, label: "Deliverables", href: "/deliverables" },
    { icon: Users, label: "Customers", href: "/customers" },
  ];

  return (
    <div className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
          <div className="w-4 h-4 bg-sidebar-primary-foreground rounded-full" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-sidebar-foreground">
          NEXUS
        </span>
      </div>

      <div className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 font-mono text-sm h-10 mb-1",
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <Link href="/settings">
          <Button 
            variant="ghost" 
            className={cn(
              "w-full justify-start gap-3",
              location === "/settings"
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:text-sidebar-foreground"
            )}
          >
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </Link>
        <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10 mt-1">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}