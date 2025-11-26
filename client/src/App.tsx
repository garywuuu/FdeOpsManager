import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import WorkflowsPage from "@/pages/workflows";
import PipelinesPage from "@/pages/pipelines";
import EvalsPage from "@/pages/evals";
import CustomersPage from "@/pages/customers";
import DeliverablesPage from "@/pages/deliverables";
import SettingsPage from "@/pages/settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/workflows" component={WorkflowsPage} />
      <Route path="/pipelines" component={PipelinesPage} />
      <Route path="/evals" component={EvalsPage} />
      <Route path="/customers" component={CustomersPage} />
      <Route path="/deliverables" component={DeliverablesPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;