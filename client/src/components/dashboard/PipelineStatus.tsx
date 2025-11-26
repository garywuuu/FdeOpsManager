import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, XCircle, Clock, ArrowRight } from "lucide-react";

const pipelines = [
  { id: "ETL-001", name: "Customer_Data_Sync_v2", status: "running", duration: "45m", source: "Postgres", target: "Snowflake" },
  { id: "ETL-002", name: "Usage_Aggregator_Hourly", status: "success", duration: "12m", source: "Kafka", target: "S3" },
  { id: "ETL-003", name: "Sentiment_Analysis_Job", status: "failed", duration: "3m", source: "Intercom", target: "Vector DB" },
  { id: "ETL-004", name: "Billing_Reconciliation", status: "success", duration: "1h 20m", source: "Stripe", target: "ERP" },
  { id: "ETL-005", name: "Log_Rotation_Archiver", status: "success", duration: "5m", source: "Elastic", target: "Cold Storage" },
];

export function PipelineStatus() {
  return (
    <Card className="glass-panel border-l-4 border-l-secondary h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Pipeline Health</CardTitle>
        <Badge variant="outline" className="font-mono text-xs">98.2% Uptime</Badge>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px] pr-4">
          <div className="space-y-3">
            {pipelines.map((pipeline) => (
              <div key={pipeline.id} className="flex items-center justify-between p-2 rounded-md hover:bg-accent/5 transition-colors group border border-transparent hover:border-border/50">
                <div className="flex items-center gap-3">
                  {pipeline.status === 'running' && <Clock className="w-4 h-4 text-blue-400 animate-pulse" />}
                  {pipeline.status === 'success' && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                  {pipeline.status === 'failed' && <XCircle className="w-4 h-4 text-red-400" />}
                  
                  <div className="flex flex-col">
                    <span className="text-sm font-mono text-foreground group-hover:text-primary transition-colors">
                      {pipeline.name}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      {pipeline.source} <ArrowRight className="w-2 h-2" /> {pipeline.target}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono text-foreground">{pipeline.duration}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{pipeline.status}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}