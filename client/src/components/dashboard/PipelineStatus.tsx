import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, XCircle, Clock, ArrowRight, Plus, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Empty initial state
const initialPipelines: any[] = [];

export function PipelineStatus() {
  const [pipelines, setPipelines] = useState(initialPipelines);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newPipeline, setNewPipeline] = useState({ name: "", source: "", target: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setPipelines([{
      id: `ETL-${Math.floor(Math.random() * 1000)}`,
      name: newPipeline.name,
      status: "running",
      duration: "0m",
      source: newPipeline.source,
      target: newPipeline.target
    }, ...pipelines]);
    setIsDialogOpen(false);
    setNewPipeline({ name: "", source: "", target: "" });
  };

  return (
    <Card className="glass-panel border-l-4 border-l-secondary h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Pipeline Health</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Pipeline Monitor</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input required value={newPipeline.name} onChange={e => setNewPipeline({...newPipeline, name: e.target.value})} placeholder="e.g. Data_Sync_v1" />
              </div>
              <div className="space-y-2">
                <Label>Source</Label>
                <Input required value={newPipeline.source} onChange={e => setNewPipeline({...newPipeline, source: e.target.value})} placeholder="e.g. Postgres" />
              </div>
              <div className="space-y-2">
                <Label>Target</Label>
                <Input required value={newPipeline.target} onChange={e => setNewPipeline({...newPipeline, target: e.target.value})} placeholder="e.g. Snowflake" />
              </div>
              <Button type="submit" className="w-full">Add Monitor</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="flex-1 min-h-0">
        {pipelines.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-border/30 rounded-md">
            <Database className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-muted-foreground">No pipelines monitored</p>
            <Button variant="link" size="sm" onClick={() => setIsDialogOpen(true)} className="text-xs">Add one</Button>
          </div>
        ) : (
          <ScrollArea className="h-full pr-4">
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
        )}
      </CardContent>
    </Card>
  );
}