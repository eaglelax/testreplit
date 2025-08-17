import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import SplashScreen from "@/pages/splash-screen";
import SuperAdminMenu from "@/components/SuperAdminMenu";

function Router() {
  return (
    <Switch>
      {/* Splash Screen - Default route */}
      <Route path="/" component={SplashScreen} />
      
      {/* Home placeholder route */}
      <Route path="/home">
        <div className="min-h-screen flex items-center justify-center bg-club-o-bg">
          <div className="text-center">
            <h1 className="text-white text-2xl font-manrope font-bold mb-4">
              Bienvenue sur Club O
            </h1>
            <p className="text-white/60 font-inter">
              L'application se charge...
            </p>
          </div>
        </div>
      </Route>
      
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
