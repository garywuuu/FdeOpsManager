import { Sidebar } from "@/components/layout/Sidebar";
import { EvalResults } from "@/components/evals/EvalResults";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

export default function EvalsPage() {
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
            <h1 className="text-2xl font-display font-bold text-foreground">Agent Evaluations</h1>
            <p className="text-muted-foreground text-sm mt-1">Model performance testing, regression suites, and prompt optimization.</p>
          </div>
          <Button className="gap-2 bg-purple-600 hover:bg-purple-700 text-white border-none">
            <PlayCircle className="w-4 h-4" /> Run New Suite
          </Button>
        </div>

        <EvalResults />
      </main>
    </div>
  );
}