import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Settings, GitBranch, MoreHorizontal, Zap, Plus, Filter, Search, Rocket, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Workflow } from "@shared/schema";

export function WorkflowList() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const [newWorkflow, setNewWorkflow] = useState({
    name: "",
    trigger: "",
    steps: "",
    tags: ""
  });

  const { data: workflows = [], isLoading } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof newWorkflow) => {
      const response = await fetch("/api/workflows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          trigger: data.trigger,
          steps: parseInt(data.steps) || 1,
          status: "active",
          lastRun: "Just now",
          tags: data.tags.split(",").map(t => t.trim()).filter(Boolean)
        }),
      });
      if (!response.ok) throw new Error("Failed to create workflow");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
      setIsDialogOpen(false);
      setNewWorkflow({ name: "", trigger: "", steps: "", tags: "" });
    },
  });

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(newWorkflow);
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
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search workflows..." className="pl-8 bg-card/50 border-border/50" data-testid="input-search-workflow" />
        </div>
        <Button variant="outline" size="icon" data-testid="button-filter">
          <Filter className="w-4 h-4" />
        </Button>
        <div className="flex-1 flex justify-end">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-lg shadow-primary/20" data-testid="button-new-workflow">
                <Plus className="w-4 h-4" /> New Workflow
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border text-foreground">
              <DialogHeader>
                <DialogTitle>Create New Workflow</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateWorkflow} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Workflow Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. Onboarding_Flow_v3" 
                    value={newWorkflow.name}
                    onChange={(e) => setNewWorkflow({...newWorkflow, name: e.target.value})}
                    required
                    data-testid="input-workflow-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trigger">Trigger Type</Label>
                  <Select 
                    value={newWorkflow.trigger} 
                    onValueChange={(val) => setNewWorkflow({...newWorkflow, trigger: val})}
                  >
                    <SelectTrigger data-testid="select-trigger">
                      <SelectValue placeholder="Select trigger..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Webhook">Webhook</SelectItem>
                      <SelectItem value="Schedule (Cron)">Schedule (Cron)</SelectItem>
                      <SelectItem value="API Request">API Request</SelectItem>
                      <SelectItem value="Event Bus">Event Bus</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="steps">Number of Steps</Label>
                  <Input 
                    id="steps" 
                    type="number" 
                    min="1"
                    placeholder="e.g. 5" 
                    value={newWorkflow.steps}
                    onChange={(e) => setNewWorkflow({...newWorkflow, steps: e.target.value})}
                    required
                    data-testid="input-steps"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input 
                    id="tags" 
                    placeholder="e.g. Customer, Critical" 
                    value={newWorkflow.tags}
                    onChange={(e) => setNewWorkflow({...newWorkflow, tags: e.target.value})}
                    data-testid="input-tags"
                  />
                </div>
                <div className="pt-4 flex justify-end">
                  <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-workflow">
                    {createMutation.isPending ? "Creating..." : "Create Workflow"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {workflows.length === 0 ? (
        <Card className="border-dashed border-2 border-border/50 bg-transparent">
          <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
            <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
              <Rocket className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No workflows yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Get started by creating your first workflow to orchestrate integrations and data flows.
            </p>
            <Button onClick={() => setIsDialogOpen(true)} variant="secondary" data-testid="button-create-first-workflow">
              <Plus className="w-4 h-4 mr-2" /> Create Workflow
            </Button>
          </CardContent>
        </Card>
      ) : (
        workflows.map((wf) => (
          <Card key={wf.id} className="group hover:border-primary/50 transition-all duration-300 glass-panel" data-testid={`card-workflow-${wf.id}`}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-md flex items-center justify-center border border-border ${wf.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                  <Zap className="w-5 h-5" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-bold font-mono text-foreground" data-testid={`text-workflow-name-${wf.id}`}>{wf.name}</h3>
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
                    <div className="flex gap-1 ml-2">
                      {wf.tags.map((tag: string) => (
                        <span key={tag} className="bg-secondary px-1 rounded text-[9px]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-play-${wf.id}`}>
                  <Play className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-settings-${wf.id}`}>
                  <Settings className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-more-${wf.id}`}>
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
