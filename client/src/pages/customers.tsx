import { Sidebar } from "@/components/layout/Sidebar";
import { CustomerList } from "@/components/customers/CustomerList";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Activity } from "lucide-react";

export default function CustomersPage() {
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
            <h1 className="text-2xl font-display font-bold text-foreground">Customer Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Track account health, integration status, and deployment tiers.</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card className="glass-panel">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-md">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Total Accounts</p>
                <p className="text-2xl font-mono font-bold">-</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-panel">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-green-500/10 rounded-md">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Active ARR</p>
                <p className="text-2xl font-mono font-bold text-green-400">-</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-md">
                <Activity className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">At Risk</p>
                <p className="text-2xl font-mono font-bold text-orange-400">-</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <CustomerList />
      </main>
    </div>
  );
}