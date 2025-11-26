import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Download, Github, Key, Shield, Globe, Database } from "lucide-react";
import bgImage from "@assets/generated_images/dark_abstract_technical_grid_background.png";

export default function SettingsPage() {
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
      
      <main className="pl-64 min-h-screen relative z-10 p-8 flex flex-col gap-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage workspace configuration, API keys, and export options.</p>
          </div>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="bg-card/50 border border-border/50">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="developer">Developer & Export</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>Workspace Preferences</CardTitle>
                <CardDescription>Customize your interface and environment settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Dark Mode</Label>
                      <div className="text-xs text-muted-foreground">Force dark theme across all modules</div>
                    </div>
                    <Switch checked={true} disabled />
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Compact View</Label>
                      <div className="text-xs text-muted-foreground">Increase data density in tables</div>
                    </div>
                    <Switch />
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Desktop Notifications</Label>
                      <div className="text-xs text-muted-foreground">Alerts for failed pipeline jobs</div>
                    </div>
                    <Switch checked={true} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integrations">
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>API Connections</CardTitle>
                <CardDescription>Manage credentials for external services.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/10 rounded-md">
                        <Database className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="font-medium">Snowflake</div>
                        <div className="text-xs text-muted-foreground">Connected as admin_role</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-500/10 rounded-md">
                        <Globe className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <div className="font-medium">OpenAI</div>
                        <div className="text-xs text-muted-foreground">Key ending in ...sk8s</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Rotate Key</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-500/10 rounded-md">
                        <Key className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <div className="font-medium">Stripe</div>
                        <div className="text-xs text-muted-foreground">No active connection</div>
                      </div>
                    </div>
                    <Button size="sm">Connect</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="developer">
            <div className="grid gap-6">
              <Card className="glass-panel">
                <CardHeader>
                  <CardTitle>Source Control</CardTitle>
                  <CardDescription>Sync your workspace with an external Git repository.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <Input value="git@github.com:acme-inc/nexus-fde-platform.git" readOnly className="font-mono text-xs" />
                    <Button variant="secondary" className="gap-2">
                      <Github className="w-4 h-4" /> Sync
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground bg-accent/5 p-3 rounded border border-border/50">
                    <span className="text-primary font-mono">TIP:</span> You can clone this entire project to your local machine using standard Git commands. The codebase is structured as a standard Vite + React application.
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-panel border-l-4 border-l-yellow-500">
                <CardHeader>
                  <CardTitle>Export Data</CardTitle>
                  <CardDescription>Download a snapshot of your local configuration.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="gap-2 w-full sm:w-auto">
                    <Download className="w-4 h-4" /> Download Project Zip
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}