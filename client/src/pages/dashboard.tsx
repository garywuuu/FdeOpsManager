import { Sidebar } from "@/components/layout/Sidebar";
import { PipelineStatus } from "@/components/dashboard/PipelineStatus";
import { AgentEvals } from "@/components/dashboard/AgentEvals";
import { CustomerMetrics } from "@/components/dashboard/CustomerMetrics";
import { WorkflowCanvas } from "@/components/dashboard/WorkflowCanvas";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

export default function Dashboard() {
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
              Mission Control
            </h1>
            <p className="text-muted-foreground mt-1 font-mono text-sm">
              System Status: <span className="text-primary">OPTIMAL</span>
            </p>
          </div>
          <div className="flex gap-4 font-mono text-xs text-muted-foreground">
            <div>
              <span className="block text-[10px] uppercase tracking-wider opacity-70">Region</span>
              US-EAST-1
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider opacity-70">Environment</span>
              PRODUCTION
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider opacity-70">Build</span>
              v4.2.0-rc1
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
          {/* Top Row */}
          <div className="col-span-12 md:col-span-4 h-[280px]">
            <PipelineStatus />
          </div>
          <div className="col-span-12 md:col-span-5 h-[280px]">
            <AgentEvals />
          </div>
          <div className="col-span-12 md:col-span-3 h-[280px]">
            <CustomerMetrics />
          </div>

          {/* Bottom Row - Workflow Canvas */}
          <div className="col-span-12 h-[400px] md:h-auto">
            <div className="h-full flex flex-col gap-2">
              <h2 className="text-sm font-display uppercase tracking-wider text-muted-foreground ml-1">Active Orchestration</h2>
              <WorkflowCanvas />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}