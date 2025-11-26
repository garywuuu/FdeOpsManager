import { Sidebar } from "@/components/layout/Sidebar";
import { PipelineTable } from "@/components/pipelines/PipelineTable";
import { Button } from "@/components/ui/button";
import { Plus, Database } from "lucide-react";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

export default function PipelinesPage() {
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
            <h1 className="text-2xl font-display font-bold text-foreground">Data Pipelines</h1>
            <p className="text-muted-foreground text-sm mt-1">ETL jobs, data syncs, and stream processing monitors.</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Create Job
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-2">
           <div className="bg-card/50 border border-border/50 p-4 rounded-lg">
             <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Throughput</div>
             <div className="text-2xl font-mono font-bold text-primary">45.2 MB/s</div>
           </div>
           <div className="bg-card/50 border border-border/50 p-4 rounded-lg">
             <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Active Connections</div>
             <div className="text-2xl font-mono font-bold text-foreground">842</div>
           </div>
           <div className="bg-card/50 border border-border/50 p-4 rounded-lg">
             <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Error Rate</div>
             <div className="text-2xl font-mono font-bold text-green-400">0.02%</div>
           </div>
           <div className="bg-card/50 border border-border/50 p-4 rounded-lg">
             <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Data Lag</div>
             <div className="text-2xl font-mono font-bold text-foreground">12ms</div>
           </div>
        </div>

        <PipelineTable />
      </main>
    </div>
  );
}