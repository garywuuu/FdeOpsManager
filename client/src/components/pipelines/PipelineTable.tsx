import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RefreshCw, Terminal, Database, ArrowRight, Plus, Filter, Search, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import type { Pipeline } from "@shared/schema";

export function PipelineTable() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const [newJob, setNewJob] = useState({
    name: "",
    type: "",
    source: "",
    dest: ""
  });

  const { data: jobs = [], isLoading } = useQuery<Pipeline[]>({
    queryKey: ["/api/pipelines"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof newJob) => {
      const response = await fetch("/api/pipelines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          type: data.type,
          source: data.source,
          dest: data.dest,
          status: "Waiting",
          rows: "-",
          latency: "-"
        }),
      });
      if (!response.ok) throw new Error("Failed to create pipeline");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pipelines"] });
      setIsDialogOpen(false);
      setNewJob({ name: "", type: "", source: "", dest: "" });
    },
  });

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(newJob);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search pipelines..." className="pl-8 bg-card/50 border-border/50" data-testid="input-search-pipeline" />
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" data-testid="button-create-job">
              <Plus className="w-4 h-4" /> Create Job
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-foreground">
            <DialogHeader>
              <DialogTitle>Configure New Pipeline</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateJob} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Pipeline Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. postgres_to_snowflake_sync" 
                  value={newJob.name}
                  onChange={(e) => setNewJob({...newJob, name: e.target.value})}
                  required
                  data-testid="input-pipeline-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Pipeline Type</Label>
                <Select 
                  value={newJob.type} 
                  onValueChange={(val) => setNewJob({...newJob, type: val})}
                >
                  <SelectTrigger data-testid="select-type">
                    <SelectValue placeholder="Select type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Batch">Batch</SelectItem>
                    <SelectItem value="Stream">Stream</SelectItem>
                    <SelectItem value="CDC">CDC (Change Data Capture)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="source">Source</Label>
                  <Input 
                    id="source" 
                    placeholder="e.g. Postgres" 
                    value={newJob.source}
                    onChange={(e) => setNewJob({...newJob, source: e.target.value})}
                    required
                    data-testid="input-source"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dest">Destination</Label>
                  <Input 
                    id="dest" 
                    placeholder="e.g. Snowflake" 
                    value={newJob.dest}
                    onChange={(e) => setNewJob({...newJob, dest: e.target.value})}
                    required
                    data-testid="input-dest"
                  />
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-pipeline">
                  {createMutation.isPending ? "Deploying..." : "Deploy Pipeline"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {jobs.length === 0 ? (
        <Card className="border-dashed border-2 border-border/50 bg-transparent">
          <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
            <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
              <Database className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No active pipelines</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Configure your first ETL or streaming job to start moving data.
            </p>
            <Button onClick={() => setIsDialogOpen(true)} variant="secondary" data-testid="button-create-first-job">
              <Plus className="w-4 h-4 mr-2" /> Create Job
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-md border border-border bg-card/50 overflow-hidden">
          <div className="p-2 border-b border-border bg-muted/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono px-2">
              <Terminal className="w-3 h-3" />
              <span>etl_cluster_us_east_1</span>
            </div>
            <div className="flex gap-2">
               <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1" data-testid="button-refresh">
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
                <TableRow key={job.id} className="hover:bg-muted/50 border-border/50 group" data-testid={`row-pipeline-${job.id}`}>
                  <TableCell className="font-mono text-sm font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <Database className="w-3 h-3 text-muted-foreground" />
                      <span data-testid={`text-pipeline-name-${job.id}`}>{job.name}</span>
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
                    }`} data-testid={`status-pipeline-${job.id}`}>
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
      )}
    </div>
  );
}
