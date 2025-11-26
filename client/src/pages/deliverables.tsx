import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { FileText, Plus, Download, ExternalLink, Filter, Search, Calendar, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";
import type { Deliverable } from "@shared/schema";

export default function DeliverablesPage() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newDeliverable, setNewDeliverable] = useState({
    title: "",
    client: "",
    type: "",
    dueDate: "",
    status: "Draft",
    assignee: "Unassigned",
    progress: 0
  });

  const { data: deliverables = [], isLoading } = useQuery<Deliverable[]>({
    queryKey: ["/api/deliverables"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof newDeliverable) => {
      const response = await fetch("/api/deliverables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create deliverable");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deliverables"] });
      setIsDialogOpen(false);
      setNewDeliverable({ title: "", client: "", type: "", dueDate: "", status: "Draft", assignee: "Unassigned", progress: 0 });
    },
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(newDeliverable);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden relative">
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none z-0 mix-blend-overlay"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <Sidebar />
      
      <main className="pl-64 min-h-screen relative z-10 p-8 flex flex-col gap-6">
        <div className="flex items-end justify-between border-b border-border/40 pb-4">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">
              Deliverables
            </h1>
            <p className="text-muted-foreground mt-1">Manage client reports, presentations, and documentation.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" /> Export
            </Button>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-lg shadow-primary/20" data-testid="button-new-deliverable">
                  <Plus className="w-4 h-4" /> New Deliverable
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Deliverable</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreate} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input 
                      placeholder="e.g. Q1 Business Review" 
                      value={newDeliverable.title}
                      onChange={e => setNewDeliverable({...newDeliverable, title: e.target.value})}
                      required
                      data-testid="input-deliverable-title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Client</Label>
                    <Input 
                      placeholder="e.g. Wayne Enterprises" 
                      value={newDeliverable.client}
                      onChange={e => setNewDeliverable({...newDeliverable, client: e.target.value})}
                      required
                      data-testid="input-deliverable-client"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select 
                        value={newDeliverable.type}
                        onValueChange={val => setNewDeliverable({...newDeliverable, type: val})}
                        required
                      >
                        <SelectTrigger data-testid="select-deliverable-type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Presentation">Presentation</SelectItem>
                          <SelectItem value="Report">Report</SelectItem>
                          <SelectItem value="Documentation">Documentation</SelectItem>
                          <SelectItem value="Audit">Audit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Due Date</Label>
                      <Input 
                        type="date"
                        value={newDeliverable.dueDate}
                        onChange={e => setNewDeliverable({...newDeliverable, dueDate: e.target.value})}
                        required
                        data-testid="input-deliverable-date"
                      />
                    </div>
                  </div>
                  <DialogFooter className="pt-4">
                    <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-deliverable">
                      {createMutation.isPending ? "Creating..." : "Create Deliverable"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search deliverables..." className="pl-8 bg-card/50 border-border/50" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : deliverables.length === 0 ? (
          <Card className="border-dashed border-2 border-border/50 bg-transparent">
            <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
              <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No deliverables found</h3>
              <p className="text-sm text-muted-foreground max-w-sm mb-6">
                Create your first deliverable to start tracking client projects and deadlines.
              </p>
              <Button onClick={() => setIsDialogOpen(true)} variant="secondary">
                <Plus className="w-4 h-4 mr-2" /> New Deliverable
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-border bg-card/50 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="w-[100px] font-mono text-xs uppercase tracking-wider">ID</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Title</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Client</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Type</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Status</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Due Date</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Progress</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deliverables.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/50 border-border/50 group" data-testid={`row-deliverable-${item.id}`}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {item.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary/70" />
                        <span className="font-medium" data-testid={`text-deliverable-title-${item.id}`}>{item.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>{item.client}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal text-xs">
                        {item.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                        item.status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        item.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        item.status === 'Review' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {item.status}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground text-xs">
                        <Calendar className="w-3 h-3" />
                        {item.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="w-full max-w-[100px] h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-500" 
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </main>
    </div>
  );
}