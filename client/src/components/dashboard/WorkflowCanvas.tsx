import { useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export function WorkflowCanvas() {
  return (
    <Card className="glass-panel h-full overflow-hidden relative border-none bg-black/20">
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="secondary" className="font-mono text-xs backdrop-blur-md bg-background/50">Active Workflow: Onboarding_Flow_v3</Badge>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Abstract visualization of nodes */}
        <svg className="w-full h-full absolute inset-0 pointer-events-none opacity-50">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Connecting Lines */}
          <path d="M 200 150 C 300 150, 300 300, 400 300" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" />
          <path d="M 400 300 C 500 300, 500 200, 600 200" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.5" />
          <path d="M 400 300 C 500 300, 500 400, 600 400" fill="none" stroke="hsl(var(--chart-2))" strokeWidth="2" opacity="0.5" />
        </svg>

        {/* Nodes */}
        <div className="relative w-full h-full p-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-[120px] left-[150px] w-32 h-16 bg-card border border-primary/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.2)]"
          >
            <div className="text-xs font-mono text-primary">Webhook In</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-[270px] left-[350px] w-40 h-20 bg-card border border-border rounded-lg flex flex-col items-center justify-center z-10"
          >
            <div className="text-xs font-mono font-bold">Data Router</div>
            <div className="text-[10px] text-muted-foreground mt-1">Processing...</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute top-[170px] left-[550px] w-32 h-16 bg-card border border-border rounded-lg flex items-center justify-center"
          >
            <div className="text-xs font-mono text-foreground">Vector Store</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-[370px] left-[550px] w-32 h-16 bg-card border border-chart-2/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.1)]"
          >
            <div className="text-xs font-mono text-chart-2">Slack Alert</div>
          </motion.div>
        </div>
      </div>
    </Card>
  );
}