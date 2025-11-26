import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { FileText, Plus, Download, ExternalLink, Filter, Search, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

const mockDeliverables = [
  {
    id: "del-1023",
    title: "Q1 Business Review Deck",
    client: "Wayne Enterprises",
    type: "Presentation",
    status: "Draft",
    dueDate: "2025-04-15",
    assignee: "Bruce W.",
    progress: 45
  },
  {
    id: "del-1024",
    title: "API Integration Guide v2.0",
    client: "Stark Industries",
    type: "Documentation",
    status: "Review",
    dueDate: "2025-04-10",
    assignee: "Tony S.",
    progress: 90
  },
  {
    id: "del-1025",
    title: "Monthly Usage Report - March",
    client: "Oscorp",
    type: "Report",
    status: "Completed",
    dueDate: "2025-03-31",
    assignee: "Harry O.",
    progress: 100
  },
  {
    id: "del-1026",
    title: "Security Audit Findings",
    client: "LexCorp",
    type: "Audit",
    status: "In Progress",
    dueDate: "2025-04-20",
    assignee: "Lex L.",
    progress: 60
  },
  {
    id: "del-1027",
    title: "Custom Dashboard Specs",
    client: "Cyberdyne Systems",
    type: "Spec Sheet",
    status: "Pending",
    dueDate: "2025-04-25",
    assignee: "Sarah C.",
    progress: 10
  },
  {
    id: "del-1028",
    title: "Q2 Roadmap Presentation",
    client: "Umbrella Corp",
    type: "Presentation",
    status: "Draft",
    dueDate: "2025-05-01",
    assignee: "Albert W.",
    progress: 25
  }
];

export default function DeliverablesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden relative">
      {/* Background Texture */}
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
        {/* Header */}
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
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4" /> New Deliverable
            </Button>
          </div>
        </div>

        {/* Filters */}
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

        {/* Table */}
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
              {mockDeliverables.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50 border-border/50 group">
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {item.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary/70" />
                      <span className="font-medium">{item.title}</span>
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
      </main>
    </div>
  );
}