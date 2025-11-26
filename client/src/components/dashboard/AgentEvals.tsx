import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";

const data = [
  { name: "RAG-v1", pass: 85, fail: 15 },
  { name: "RAG-v2", pass: 92, fail: 8 },
  { name: "Code-Gen", pass: 78, fail: 22 },
  { name: "Summarizer", pass: 95, fail: 5 },
  { name: "SQL-Gen", pass: 88, fail: 12 },
];

export function AgentEvals() {
  return (
    <Card className="glass-panel border-l-4 border-l-primary h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Agent Evals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[180px] w-full mt-2">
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
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-foreground">92%</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Avg Pass Rate</div>
          </div>
          <div className="text-center border-l border-border/50">
            <div className="text-2xl font-mono font-bold text-primary">142</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Runs Today</div>
          </div>
          <div className="text-center border-l border-border/50">
            <div className="text-2xl font-mono font-bold text-foreground">v2.4</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Latest Model</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}