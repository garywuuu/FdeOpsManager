import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, Building2, MoreHorizontal, ExternalLink, Signal } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Empty initial state
const initialCustomers: any[] = [];

export function CustomerList() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    tier: "",
    status: "",
    arr: ""
  });

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = {
      id: `cust-${Math.floor(Math.random() * 9000) + 1000}`,
      name: newCustomer.name,
      tier: newCustomer.tier,
      status: newCustomer.status,
      arr: newCustomer.arr,
      health: Math.random() > 0.7 ? 100 : Math.random() > 0.4 ? 85 : 60,
      lastActive: "Just now"
    };
    
    setCustomers([customer, ...customers]);
    setIsDialogOpen(false);
    setNewCustomer({ name: "", tier: "", status: "", arr: "" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search customers..." className="pl-8 bg-card/50 border-border/50" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4" /> Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-foreground">
            <DialogHeader>
              <DialogTitle>Onboard New Customer</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateCustomer} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Company Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Wayne Enterprises" 
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tier">Tier</Label>
                  <Select 
                    value={newCustomer.tier} 
                    onValueChange={(val) => setNewCustomer({...newCustomer, tier: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select tier..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Enterprise">Enterprise</SelectItem>
                      <SelectItem value="Growth">Growth</SelectItem>
                      <SelectItem value="Startup">Startup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={newCustomer.status} 
                    onValueChange={(val) => setNewCustomer({...newCustomer, status: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Live">Live</SelectItem>
                      <SelectItem value="Onboarding">Onboarding</SelectItem>
                      <SelectItem value="Churn Risk">Churn Risk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="arr">Annual Recurring Revenue (ARR)</Label>
                <Input 
                  id="arr" 
                  placeholder="e.g. $120,000" 
                  value={newCustomer.arr}
                  onChange={(e) => setNewCustomer({...newCustomer, arr: e.target.value})}
                  required
                />
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit">Add Customer</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {customers.length === 0 ? (
        <Card className="border-dashed border-2 border-border/50 bg-transparent">
          <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
            <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
              <Building2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No customers found</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Add your first customer account to track integration status, health scores, and deliverables.
            </p>
            <Button onClick={() => setIsDialogOpen(true)} variant="secondary">
              <Plus className="w-4 h-4 mr-2" /> Add Customer
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-md border border-border bg-card/50 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="w-[300px] font-mono text-xs uppercase tracking-wider">Company</TableHead>
                <TableHead className="font-mono text-xs uppercase tracking-wider">Tier</TableHead>
                <TableHead className="font-mono text-xs uppercase tracking-wider">Status</TableHead>
                <TableHead className="font-mono text-xs uppercase tracking-wider">Health</TableHead>
                <TableHead className="text-right font-mono text-xs uppercase tracking-wider">ARR</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((cust) => (
                <TableRow key={cust.id} className="hover:bg-muted/50 border-border/50 group">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 rounded-md border border-border/50 bg-muted">
                        <AvatarFallback className="rounded-md text-xs font-bold text-muted-foreground">
                          {cust.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm text-foreground">{cust.name}</div>
                        <div className="text-xs text-muted-foreground font-mono">{cust.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-[10px] border-border/50">
                      {cust.tier}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                      cust.status === 'Live' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                      cust.status === 'Onboarding' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {cust.status}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Signal className={`w-4 h-4 ${
                        cust.health >= 90 ? 'text-green-500' : 
                        cust.health >= 70 ? 'text-yellow-500' : 'text-red-500'
                      }`} />
                      <span className="text-sm font-mono">{cust.health}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {cust.arr}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}