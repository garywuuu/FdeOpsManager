import { Sidebar } from "@/components/layout/Sidebar";
import { WorkflowList } from "@/components/workflows/WorkflowList";
import { Button } from "@/components/ui/button";
import { Plus, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

export default function WorkflowsPage() {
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Workflow Orchestration</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage and monitor cross-system integration flows.</p>
          </div>
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4" /> New Workflow
          </Button>
        </div>

        <div className="flex items-center gap-4 mb-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search workflows..." className="pl-8 bg-card/50 border-border/50" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        <WorkflowList />
      </main>
    </div>
  );
}