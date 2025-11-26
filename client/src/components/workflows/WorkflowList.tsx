import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Settings, GitBranch, MoreHorizontal, Zap, Plus, Filter, Search, Rocket } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Empty initial state
const initialWorkflows: any[] = [];

export function WorkflowList() {
  const [workflows, setWorkflows] = useState(initialWorkflows);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newWorkflow, setNewWorkflow] = useState({
    name: "",
    trigger: "",
    steps: "",
    tags: ""
  });

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    const workflow = {
      id: `wf-${Math.floor(Math.random() * 9000) + 1000}`,
      name: newWorkflow.name,
      trigger: newWorkflow.trigger,
      steps: parseInt(newWorkflow.steps) || 1,
      status: "active",
      lastRun: "Just now",
      tags: newWorkflow.tags.split(",").map(t => t.trim()).filter(Boolean)
    };
    
    setWorkflows([workflow, ...workflows]);
    setIsDialogOpen(false);
    setNewWorkflow({ name: "", trigger: "", steps: "", tags: "" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search workflows..." className="pl-8 bg-card/50 border-border/50" />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
        <div className="flex-1 flex justify-end">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-lg shadow-primary/20">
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
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trigger">Trigger Type</Label>
                  <Select 
                    value={newWorkflow.trigger} 
                    onValueChange={(val) => setNewWorkflow({...newWorkflow, trigger: val})}
                  >
                    <SelectTrigger>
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
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input 
                    id="tags" 
                    placeholder="e.g. Customer, Critical" 
                    value={newWorkflow.tags}
                    onChange={(e) => setNewWorkflow({...newWorkflow, tags: e.target.value})}
                  />
                </div>
                <div className="pt-4 flex justify-end">
                  <Button type="submit">Create Workflow</Button>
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
            <Button onClick={() => setIsDialogOpen(true)} variant="secondary">
              <Plus className="w-4 h-4 mr-2" /> Create Workflow
            </Button>
          </CardContent>
        </Card>
      ) : (
        workflows.map((wf) => (
          <Card key={wf.id} className="group hover:border-primary/50 transition-all duration-300 glass-panel">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-md flex items-center justify-center border border-border ${wf.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                  <Zap className="w-5 h-5" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-bold font-mono text-foreground">{wf.name}</h3>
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
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Play className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Settings className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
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