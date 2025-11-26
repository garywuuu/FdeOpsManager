import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Presentation, FileSpreadsheet, Plus, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Initial mock data
const initialDeliverables = [
  { client: "Wayne Ent.", type: "QBR Deck", status: "Draft", due: "Today" },
  { client: "Stark Ind.", type: "Integration", status: "Review", due: "Tomorrow" },
  { client: "Oscorp", type: "Report", status: "Pending", due: "In 2 days" },
];

export function CustomerMetrics() {
  const [deliverables, setDeliverables] = useState(initialDeliverables);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({ client: "", type: "", status: "Draft" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setDeliverables([...deliverables, { ...newItem, due: "Today" }]);
    setIsDialogOpen(false);
    setNewItem({ client: "", type: "", status: "Draft" });
  };

  return (
    <Card className="glass-panel border-l-4 border-l-chart-3 h-full flex flex-col">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-md font-display tracking-wide text-muted-foreground uppercase">Deliverables</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Deliverable</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label>Client Name</Label>
                <Input required value={newItem.client} onChange={e => setNewItem({...newItem, client: e.target.value})} placeholder="e.g. Acme Corp" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={newItem.type} onValueChange={val => setNewItem({...newItem, type: val})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="QBR Deck">QBR Deck</SelectItem>
                    <SelectItem value="Usage Report">Usage Report</SelectItem>
                    <SelectItem value="Integration Guide">Integration Guide</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full">Add Item</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between min-h-0">
        {deliverables.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-border/30 rounded-md">
            <FileText className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-muted-foreground">No pending deliverables</p>
            <Button variant="link" size="sm" onClick={() => setIsDialogOpen(true)} className="text-xs">Add item</Button>
          </div>
        ) : (
          <>
            <div className="space-y-3 overflow-y-auto pr-1 flex-1">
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
            
            <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-border/50">
              <Button variant="outline" size="sm" className="w-full text-xs gap-2 h-8">
                <Presentation className="w-3 h-3" />
                Gen Slides
              </Button>
              <Button variant="outline" size="sm" className="w-full text-xs gap-2 h-8">
                <FileSpreadsheet className="w-3 h-3" />
                Export CSV
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}