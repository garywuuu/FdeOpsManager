import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Presentation, FileSpreadsheet } from "lucide-react";

const deliverables = [
  { client: "Acme Corp", type: "QBR Deck", status: "Draft", due: "Today" },
  { client: "Globex", type: "Usage Report", status: "Ready", due: "Tomorrow" },
  { client: "Stark Ind", type: "Integration Guide", status: "Review", due: "Nov 28" },
];

export function CustomerMetrics() {
  return (
    <Card className="glass-panel border-l-4 border-l-chart-3 h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Deliverables</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {deliverables.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2 bg-accent/5 rounded border border-border/30">
              <div>
                <div className="font-semibold text-sm">{item.client}</div>
                <div className="text-xs text-muted-foreground">{item.type}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground">{item.status}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-4">
          <Button variant="outline" size="sm" className="w-full text-xs gap-2 h-8">
            <Presentation className="w-3 h-3" />
            Gen Slides
          </Button>
          <Button variant="outline" size="sm" className="w-full text-xs gap-2 h-8">
            <FileSpreadsheet className="w-3 h-3" />
            Export CSV
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}