import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Bot } from "lucide-react";

// Empty initial state
const initialData: any[] = [];

export function AgentEvals() {
  const [data, setData] = useState(initialData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEval, setNewEval] = useState({ name: "", pass: 0, fail: 0 });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setData([...data, { name: newEval.name, pass: Number(newEval.pass), fail: Number(newEval.fail) }]);
    setIsDialogOpen(false);
    setNewEval({ name: "", pass: 0, fail: 0 });
  };

  return (
    <Card className="glass-panel border-l-4 border-l-primary h-full flex flex-col">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Agent Evals</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Eval Metric</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label>Suite Name</Label>
                <Input required value={newEval.name} onChange={e => setNewEval({...newEval, name: e.target.value})} placeholder="e.g. RAG-v1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Pass Count</Label>
                  <Input type="number" required value={newEval.pass} onChange={e => setNewEval({...newEval, pass: Number(e.target.value)})} />
                </div>
                <div className="space-y-2">
                  <Label>Fail Count</Label>
                  <Input type="number" required value={newEval.fail} onChange={e => setNewEval({...newEval, fail: Number(e.target.value)})} />
                </div>
              </div>
              <Button type="submit" className="w-full">Add Metric</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 flex flex-col">
        {data.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-border/30 rounded-md">
            <Bot className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-muted-foreground">No evaluation data</p>
            <Button variant="link" size="sm" onClick={() => setIsDialogOpen(true)} className="text-xs">Add metrics</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    fontFamily="JetBrains Mono"
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '4px' }}
                    itemStyle={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
                    cursor={{fill: 'hsl(var(--accent)/0.1)'}}
                  />
                  <Bar dataKey="pass" stackId="a" fill="hsl(var(--chart-2))" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="fail" stackId="a" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 border-t border-border/50 pt-4">
              <div className="text-center">
                <div className="text-2xl font-mono font-bold text-foreground">
                  {Math.round(data.reduce((acc, cur) => acc + (cur.pass / (cur.pass + cur.fail) * 100), 0) / data.length)}%
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Avg Pass Rate</div>
              </div>
              <div className="text-center border-l border-border/50">
                <div className="text-2xl font-mono font-bold text-primary">
                  {data.reduce((acc, cur) => acc + cur.pass + cur.fail, 0)}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Total Runs</div>
              </div>
              <div className="text-center border-l border-border/50">
                <div className="text-2xl font-mono font-bold text-foreground">v1.0</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Model Ver</div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}