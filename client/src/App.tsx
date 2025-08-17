import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import SplashScreen from "@/pages/splash-screen";
import MaintenanceScreen from "@/pages/maintenance-screen";
import SuperAdminMenu from "@/components/SuperAdminMenu";

function Router() {
  return (
    <Switch>
      {/* Splash Screen - Default route */}
      <Route path="/" component={SplashScreen} />
      
      {/* PAGE 2 - MaintenanceScreen */}
      <Route path="/maintenance" component={MaintenanceScreen} />
      
      {/* Fallback to 404 */}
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
        <SuperAdminMenu />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
