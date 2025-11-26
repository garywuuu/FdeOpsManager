import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Pause, Settings, GitBranch, MoreHorizontal, Zap } from "lucide-react";

const workflows = [
  { 
    id: "wf-8392", 
    name: "Onboarding_Flow_v3", 
    trigger: "Webhook (Typeform)", 
    steps: 8, 
    status: "active", 
    lastRun: "2m ago",
    tags: ["Customer", "Critical"]
  },
  { 
    id: "wf-7211", 
    name: "Support_Ticket_Triaging", 
    trigger: "Event (Intercom)", 
    steps: 12, 
    status: "active", 
    lastRun: "15m ago",
    tags: ["Support", "AI"]
  },
  { 
    id: "wf-1029", 
    name: "Legacy_Data_Migration", 
    trigger: "Schedule (Cron)", 
    steps: 45, 
    status: "paused", 
    lastRun: "2d ago",
    tags: ["Internal", "Migration"]
  },
  { 
    id: "wf-4452", 
    name: "Lead_Enrichment_Clearbit", 
    trigger: "API Request", 
    steps: 4, 
    status: "active", 
    lastRun: "45s ago",
    tags: ["Sales"]
  },
];

export function WorkflowList() {
  return (
    <div className="space-y-4">
      {workflows.map((wf) => (
        <Card key={wf.id} className="group hover:border-primary/50 transition-all duration-300 glass-panel">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-md flex items-center justify-center border border-border ${wf.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                <Zap className="w-5 h-5" />
              </div>
              
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-sm font-bold font-mono text-foreground">{wf.name}</h3>
                  <Badge variant="outline" className="text-[10px] h-5 px-1.5 border-border/50 text-muted-foreground">
                    {wf.id}
                  </Badge>
                  {wf.status === 'active' && <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
                </div>
                
                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground font-mono">
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {wf.trigger}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitBranch className="w-3 h-3" /> {wf.steps} Steps
                  </span>
                  <span>Last: {wf.lastRun}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Play className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Settings className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="w-3 h-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}