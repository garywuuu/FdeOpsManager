import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, AlertTriangle, ChevronRight } from "lucide-react";

const evalRuns = [
  { id: "run-492", prompt: "Summarize the Q3 financial report...", expected: "Revenue growth 12%...", actual: "Revenue grew by 12%...", score: 0.98, status: "pass" },
  { id: "run-493", prompt: "Generate SQL for active users...", expected: "SELECT * FROM users...", actual: "SELECT * FROM users...", score: 1.0, status: "pass" },
  { id: "run-494", prompt: "Explain the error in this log...", expected: "Connection timeout...", actual: "I cannot determine...", score: 0.45, status: "fail" },
  { id: "run-495", prompt: "Draft email to customer...", expected: "Dear [Name]...", actual: "Hi there...", score: 0.82, status: "warn" },
];

export function EvalResults() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 space-y-4">
        <Card className="glass-panel border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-display">Recent Eval Runs</CardTitle>
              <Tabs defaultValue="all" className="w-[200px]">
                <TabsList className="grid w-full grid-cols-3 h-7 bg-muted/50">
                  <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                  <TabsTrigger value="pass" className="text-xs">Pass</TabsTrigger>
                  <TabsTrigger value="fail" className="text-xs">Fail</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {evalRuns.map((run) => (
              <div key={run.id} className="p-3 rounded border border-border/40 hover:bg-accent/5 transition-colors flex gap-4 items-start group cursor-pointer">
                <div className="mt-1">
                  {run.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                  {run.status === 'fail' && <XCircle className="w-4 h-4 text-red-400" />}
                  {run.status === 'warn' && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-muted-foreground">{run.id}</span>
                    <Badge variant={run.status === 'fail' ? 'destructive' : 'outline'} className="text-[10px] h-4 px-1">
                      Score: {run.score}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium truncate text-foreground/90">{run.prompt}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span className="uppercase text-[10px] tracking-wider opacity-70">Model: GPT-4o</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="uppercase text-[10px] tracking-wider opacity-70">Latency: 1.2s</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 self-center" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="glass-panel border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground">Model Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Hallucination Rate</span>
                <span className="font-mono">2.4%</span>
              </div>
              <Progress value={2.4} className="h-1.5 bg-muted" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Context Recall</span>
                <span className="font-mono">94.8%</span>
              </div>
              <Progress value={94.8} className="h-1.5 bg-muted" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Tone Consistency</span>
                <span className="font-mono">88.2%</span>
              </div>
              <Progress value={88.2} className="h-1.5 bg-muted" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground">Dataset Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
               <Badge variant="secondary" className="font-mono text-xs">Finance_Q3 (150)</Badge>
               <Badge variant="secondary" className="font-mono text-xs">Tech_Support (2.4k)</Badge>
               <Badge variant="secondary" className="font-mono text-xs">Legal_Contracts (80)</Badge>
               <Badge variant="outline" className="font-mono text-xs border-dashed">+ Add Dataset</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}