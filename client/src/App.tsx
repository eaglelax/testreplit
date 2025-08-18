import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import SplashScreen from "@/pages/splash-screen";
import MaintenanceScreen from "@/pages/maintenance-screen";
import ErrorBoundaryScreen from "@/pages/error-boundary-screen";
import ConsentScreen from "@/pages/consent-screen";
import PermissionsScreen from "@/pages/permissions-screen";
import NetworkErrorScreen from "@/pages/network-error-screen";
import PaymentErrorScreen from "@/pages/payment-error-screen";
import WelcomeScreen from "@/pages/welcome-screen";
import PromisesParticularScreen from "@/pages/promises-particular-screen";
import PromisesProScreen from "@/pages/promises-pro-screen";
import NotificationPermissionScreen from "@/pages/notification-permission-screen";
import SignUpScreen from "@/pages/sign-up-screen";
import OTPVerificationScreen from "@/pages/otp-verification-screen";
import AuthSuccessScreen from "@/pages/auth-success-screen";
import ServiceFamiliesScreen from "@/pages/service-families-screen";
import AppDiscoveryScreen from "@/pages/app-discovery-screen";
import ProfileTypeScreen from "@/pages/profile-type-screen";
import ProfileFormParticularScreen from "@/pages/profile-form-particular-screen";
import ProfileFormProScreen from "@/pages/profile-form-pro-screen";
import PinCreationScreen from "@/pages/pin-creation-screen";
import PinCreationProScreen from "@/pages/pin-creation-pro-screen";
import ProfileSetupSuccessScreen from "@/pages/profile-setup-success-screen";
import JoinGroupScreen from "@/pages/join-group-screen";
import GroupIntegrationSuccessScreen from "@/pages/group-integration-success-screen";
import SubscriptionPlansScreen from "@/pages/subscription-plans-screen";
import PaymentSubscriptionScreen from "@/pages/payment-subscription-screen";
import SubscriptionActiveScreen from "@/pages/subscription-active-screen";
import UserProfileScreen from "@/pages/user-profile-screen";
import SuperAdminMenu from "@/components/SuperAdminMenu";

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
    </>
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
