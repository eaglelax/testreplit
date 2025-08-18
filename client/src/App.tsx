import { Switch, Route, useLocation } from "wouter";
import { useEffect, lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Import immédiat pour les pages critiques
import SplashScreen from "@/pages/splash-screen";
import NotFound from "@/pages/not-found";

// Lazy loading pour les autres pages
const MaintenanceScreen = lazy(() => import("@/pages/maintenance-screen"));
const ErrorBoundaryScreen = lazy(() => import("@/pages/error-boundary-screen"));
const ConsentScreen = lazy(() => import("@/pages/consent-screen"));
const PermissionsScreen = lazy(() => import("@/pages/permissions-screen"));
const NetworkErrorScreen = lazy(() => import("@/pages/network-error-screen"));
const PaymentErrorScreen = lazy(() => import("@/pages/payment-error-screen"));
const WelcomeScreen = lazy(() => import("@/pages/welcome-screen"));
const PromisesParticularScreen = lazy(() => import("@/pages/promises-particular-screen"));
const PromisesProScreen = lazy(() => import("@/pages/promises-pro-screen"));
const NotificationPermissionScreen = lazy(() => import("@/pages/notification-permission-screen"));
const SignUpScreen = lazy(() => import("@/pages/sign-up-screen"));
const OTPVerificationScreen = lazy(() => import("@/pages/otp-verification-screen"));
const AuthSuccessScreen = lazy(() => import("@/pages/auth-success-screen"));
const ServiceFamiliesScreen = lazy(() => import("@/pages/service-families-screen"));
const AppDiscoveryScreen = lazy(() => import("@/pages/app-discovery-screen"));
const ProfileTypeScreen = lazy(() => import("@/pages/profile-type-screen"));
const ProfileFormParticularScreen = lazy(() => import("@/pages/profile-form-particular-screen"));
const ProfileFormProScreen = lazy(() => import("@/pages/profile-form-pro-screen"));
const PinCreationScreen = lazy(() => import("@/pages/pin-creation-screen"));
const PinCreationProScreen = lazy(() => import("@/pages/pin-creation-pro-screen"));
const ProfileSetupSuccessScreen = lazy(() => import("@/pages/profile-setup-success-screen"));
const JoinGroupScreen = lazy(() => import("@/pages/join-group-screen"));
const GroupIntegrationSuccessScreen = lazy(() => import("@/pages/group-integration-success-screen"));
const SubscriptionPlansScreen = lazy(() => import("@/pages/subscription-plans-screen"));
const PaymentSubscriptionScreen = lazy(() => import("@/pages/payment-subscription-screen"));
const SubscriptionActiveScreen = lazy(() => import("@/pages/subscription-active-screen"));
const UserProfileScreen = lazy(() => import("@/pages/user-profile-screen"));
const SuperAdminMenu = lazy(() => import("@/components/SuperAdminMenu"));

// Composant de loading optimisé
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'radial-gradient(circle at center, #492884, #1C1636)' }}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
        <p className="text-white text-sm">Chargement...</p>
      </div>
    </div>
  );
}

// Composant pour gérer le scroll vers le haut lors des changements de route
function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LoadingFallback />}>
        <Switch>
      {/* Splash Screen - Default route */}
      <Route path="/" component={SplashScreen} />
      
      {/* PAGE 2 - MaintenanceScreen */}
      <Route path="/maintenance" component={MaintenanceScreen} />
      
      {/* PAGE 3 - ErrorBoundaryScreen */}
      <Route path="/error" component={ErrorBoundaryScreen} />
      
      {/* PAGE 4 - ConsentScreen */}
      <Route path="/consent" component={ConsentScreen} />
      
      {/* PAGE 5 - PermissionsScreen */}
      <Route path="/permissions" component={PermissionsScreen} />
      
      {/* PAGE 6 - NetworkErrorScreen */}
      <Route path="/errors/network" component={NetworkErrorScreen} />
      
      {/* PAGE 7 - PaymentErrorScreen */}
      <Route path="/errors/payment" component={PaymentErrorScreen} />
      
      {/* PAGE 8 - WelcomeScreen */}
      <Route path="/welcome" component={WelcomeScreen} />
      
      {/* PAGE 9 - PromisesParticularScreen */}
      <Route path="/onboarding/promesses-particulier" component={PromisesParticularScreen} />
      
      {/* PAGE 10 - PromisesProScreen */}
      <Route path="/onboarding/promesses-pro" component={PromisesProScreen} />
      
      {/* PAGE 11 - NotificationPermissionScreen */}
      <Route path="/permissions/notifications" component={NotificationPermissionScreen} />
      
      {/* PAGE 12 - SignUpScreen */}
      <Route path="/auth/register" component={SignUpScreen} />
      
      {/* PAGE 13 - OTPVerificationScreen */}
      <Route path="/auth/verify-otp" component={OTPVerificationScreen} />
      
      {/* PAGE 14 - AuthSuccessScreen */}
      <Route path="/auth/success" component={AuthSuccessScreen} />
      
      {/* PAGE 15 - ServiceFamiliesScreen */}
      <Route path="/onboarding/services" component={ServiceFamiliesScreen} />
      
      {/* PAGE 16 - AppDiscoveryScreen */}
      <Route path="/onboarding/discovery" component={AppDiscoveryScreen} />
      
      {/* PAGE 17 - ProfileTypeScreen */}
      <Route path="/profile/type" component={ProfileTypeScreen} />
      
      {/* PAGE 18 - ProfileFormParticularScreen */}
      <Route path="/profile/setup-particulier" component={ProfileFormParticularScreen} />
      
      {/* PAGE 19 - ProfileFormProScreen */}
      <Route path="/profile/setup-pro" component={ProfileFormProScreen} />
      
      {/* PAGE 20 - PinCreationScreen */}
      <Route path="/auth/create-pin" component={PinCreationScreen} />
      
      {/* PAGE 21 - PinCreationProScreen */}
      <Route path="/auth/create-pin-pro" component={PinCreationProScreen} />
      
      {/* PAGE 22 - ProfileSetupSuccessScreen */}
      <Route path="/profile/setup-success" component={ProfileSetupSuccessScreen} />
      
      {/* PAGE 23 - JoinGroupScreen */}
      <Route path="/groups/join" component={JoinGroupScreen} />
      
      {/* PAGE 24 - GroupIntegrationSuccessScreen */}
      <Route path="/group/integration/success" component={GroupIntegrationSuccessScreen} />
      
      {/* PAGE 25 - SubscriptionPlansScreen */}
      <Route path="/subscriptions/plans" component={SubscriptionPlansScreen} />
      
      {/* PAGE 26 - PaymentSubscriptionScreen */}
      <Route path="/payments/subscription" component={PaymentSubscriptionScreen} />
      
      {/* PAGE 27 - SubscriptionActiveScreen */}
      <Route path="/subscriptions/active" component={SubscriptionActiveScreen} />
      
      {/* PAGE 28 - UserProfileScreen */}
      <Route path="/profile/home" component={UserProfileScreen} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
        </Switch>
      </Suspense>
      <Suspense fallback={null}>
        <SuperAdminMenu />
      </Suspense>
    </>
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
