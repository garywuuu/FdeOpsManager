import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Terminal, Database, ArrowRight } from "lucide-react";

const jobs = [
  { id: "job-1", name: "postgres_to_snowflake_sync", type: "Batch", source: "Postgres (Prod)", dest: "Snowflake", status: "Running", rows: "1.2M", latency: "450ms" },
  { id: "job-2", name: "clickstream_aggregator", type: "Stream", source: "Kafka", dest: "S3 Data Lake", status: "Healthy", rows: "45k/s", latency: "12ms" },
  { id: "job-3", name: "stripe_billing_export", type: "Batch", source: "Stripe API", dest: "Postgres (Analytics)", status: "Failed", rows: "-", latency: "-" },
  { id: "job-4", name: "intercom_vector_embedding", type: "CDC", source: "Intercom", dest: "Pinecone", status: "Healthy", rows: "120/m", latency: "800ms" },
  { id: "job-5", name: "mixpanel_user_profile_sync", type: "Batch", source: "Mixpanel", dest: "Redis", status: "Waiting", rows: "-", latency: "-" },
];

export function PipelineTable() {
  return (
    <div className="rounded-md border border-border bg-card/50 overflow-hidden">
      <div className="p-2 border-b border-border bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono px-2">
          <Terminal className="w-3 h-3" />
          <span>etl_cluster_us_east_1</span>
        </div>
        <div className="flex gap-2">
           <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1">
             <RefreshCw className="w-3 h-3" /> Refresh
           </Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border/50">
            <TableHead className="w-[250px] font-mono text-xs uppercase tracking-wider">Pipeline Name</TableHead>
            <TableHead className="font-mono text-xs uppercase tracking-wider">Type</TableHead>
            <TableHead className="font-mono text-xs uppercase tracking-wider">Flow</TableHead>
            <TableHead className="font-mono text-xs uppercase tracking-wider">Status</TableHead>
            <TableHead className="text-right font-mono text-xs uppercase tracking-wider">Throughput</TableHead>
            <TableHead className="text-right font-mono text-xs uppercase tracking-wider">Latency</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id} className="hover:bg-muted/50 border-border/50 group">
              <TableCell className="font-mono text-sm font-medium text-foreground">
                <div className="flex items-center gap-2">
                  <Database className="w-3 h-3 text-muted-foreground" />
                  {job.name}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-[10px] font-mono">{job.type}</Badge>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <span className="text-foreground/80">{job.source}</span>
                  <ArrowRight className="w-3 h-3 opacity-50" />
                  <span className="text-foreground/80">{job.dest}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                  job.status === 'Running' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                  job.status === 'Healthy' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                  job.status === 'Failed' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                  'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                }`}>
                  {job.status}
                </div>
              </TableCell>
              <TableCell className="text-right font-mono text-xs">{job.rows}</TableCell>
              <TableCell className="text-right font-mono text-xs">{job.latency}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}