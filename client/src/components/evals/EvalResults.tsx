import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, XCircle, AlertTriangle, ChevronRight, PlayCircle, Plus, Bot } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Empty initial state
const initialRuns: any[] = [];

export function EvalResults() {
  const [evalRuns, setEvalRuns] = useState(initialRuns);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newEval, setNewEval] = useState({
    prompt: "",
    expected: "",
    model: "gpt-4o"
  });

  const handleRunEval = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a run result
    const score = Math.random();
    const status = score > 0.8 ? 'pass' : score > 0.5 ? 'warn' : 'fail';
    
    const run = {
      id: `run-${Math.floor(Math.random() * 1000)}`,
      prompt: newEval.prompt,
      expected: newEval.expected,
      actual: "Simulated model response...", // In a real app this would come from the model
      score: score.toFixed(2),
      status: status,
      model: newEval.model
    };
    
    setEvalRuns([run, ...evalRuns]);
    setIsDialogOpen(false);
    setNewEval({ prompt: "", expected: "", model: "gpt-4o" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 space-y-4">
        <Card className="glass-panel border-none min-h-[400px]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-display">Recent Eval Runs</CardTitle>
              <div className="flex gap-2">
                <Tabs defaultValue="all" className="w-[200px]">
                  <TabsList className="grid w-full grid-cols-3 h-7 bg-muted/50">
                    <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                    <TabsTrigger value="pass" className="text-xs">Pass</TabsTrigger>
                    <TabsTrigger value="fail" className="text-xs">Fail</TabsTrigger>
                  </TabsList>
                </Tabs>
                
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-2 bg-purple-600 hover:bg-purple-700 text-white border-none h-7">
                      <PlayCircle className="w-3 h-3" /> Run Eval
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border text-foreground sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Run New Evaluation</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleRunEval} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Prompt</label>
                        <Textarea 
                          placeholder="Enter the prompt to test..." 
                          className="min-h-[100px]"
                          value={newEval.prompt}
                          onChange={(e) => setNewEval({...newEval, prompt: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Expected Output (Ground Truth)</label>
                        <Textarea 
                          placeholder="What should the model output?" 
                          className="min-h-[80px]"
                          value={newEval.expected}
                          onChange={(e) => setNewEval({...newEval, expected: e.target.value})}
                          required
                        />
                      </div>
                      <div className="pt-4 flex justify-end">
                        <Button type="submit" className="bg-purple-600 hover:bg-purple-700">Run Test</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {evalRuns.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center p-6 border-2 border-dashed border-border/30 rounded-lg m-2">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-base font-medium text-foreground mb-1">No evaluations run</h3>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Run a test to benchmark your model performance against ground truth data.
                </p>
              </div>
            ) : (
              evalRuns.map((run) => (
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
                      <span className="uppercase text-[10px] tracking-wider opacity-70">Model: {run.model}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span className="uppercase text-[10px] tracking-wider opacity-70">Latency: 1.2s</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 self-center" />
                </div>
              ))
            )}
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
                <span className="font-mono">{evalRuns.length > 0 ? "2.4%" : "-"}</span>
              </div>
              <Progress value={evalRuns.length > 0 ? 2.4 : 0} className="h-1.5 bg-muted" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Context Recall</span>
                <span className="font-mono">{evalRuns.length > 0 ? "94.8%" : "-"}</span>
              </div>
              <Progress value={evalRuns.length > 0 ? 94.8 : 0} className="h-1.5 bg-muted" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Tone Consistency</span>
                <span className="font-mono">{evalRuns.length > 0 ? "88.2%" : "-"}</span>
              </div>
              <Progress value={evalRuns.length > 0 ? 88.2 : 0} className="h-1.5 bg-muted" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground">Dataset Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            {evalRuns.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                 <Badge variant="secondary" className="font-mono text-xs">Finance_Q3 (1)</Badge>
                 <Badge variant="outline" className="font-mono text-xs border-dashed">+ Add Dataset</Badge>
              </div>
            ) : (
              <div className="text-xs text-muted-foreground italic">No datasets active</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}