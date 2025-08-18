import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { useLocation } from "wouter";
import { 
  CogIcon, 
  HomeIcon, 
  XMarkIcon,
  EyeIcon,
  DocumentTextIcon,
  UserIcon,
  ShieldCheckIcon,
  PlayIcon,
  WifiIcon,
  CreditCardIcon,
  HandRaisedIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

interface Page {
  path: string;
  name: string;
  description: string;
  status: 'created' | 'placeholder' | 'coming-soon';
  phase: 'MVP' | 'Extension' | 'Optimisation';
  lot: string;
  slides?: { step: number; name: string; path?: string }[];
}

const SuperAdminMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(() => {
    // Récupérer la préférence sauvegardée dans localStorage
    const saved = localStorage.getItem('superAdminMenuVisible');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [currentLocation, setLocation] = useLocation();
  const [position, setPosition] = useState({ x: 16, y: 16 });
  const dragControls = useDragControls();
  const constraintsRef = useRef(null);

  // Sauvegarder la préférence de visibilité dans localStorage
  useEffect(() => {
    localStorage.setItem('superAdminMenuVisible', JSON.stringify(isVisible));
  }, [isVisible]);

  // Faire défiler automatiquement vers la page active quand le menu s'ouvre
  useEffect(() => {
    if (isOpen && constraintsRef.current) {
      const activePage = findActivePage();
      if (activePage) {
        const activeElement = document.querySelector(`[data-testid="admin-nav-${activePage.path.replace(/\//g, '-')}"]`);
        if (activeElement) {
          setTimeout(() => {
            activeElement.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'center' 
            });
          }, 300); // Délai pour permettre à l'animation d'ouverture de se terminer
        }
      }
    }
  }, [isOpen, currentLocation]);

  // Liste complète des 191 pages de l'application Club O
  const pages: Page[] = [
    // PHASE 1 - MVP CORE (88 écrans)
    // Lot 1 — Fondations & Infrastructure
    { path: "/", name: "PAGE 1 - SplashScreen", description: "Animation Tennis Ball Genesis", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/maintenance", name: "PAGE 2 - MaintenanceScreen", description: "Page maintenance/mise à jour", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/error", name: "PAGE 3 - ErrorBoundaryScreen", description: "Gestion erreurs critiques", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/consent", name: "PAGE 4 - ConsentScreen", description: "Consentement RGPD/cookies", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/permissions", name: "PAGE 5 - PermissionsScreen", description: "Permissions système", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/errors/network", name: "PAGE 6 - NetworkErrorScreen", description: "Erreur réseau avec retry", status: 'created', phase: 'MVP', lot: "Fondations" },
    { path: "/errors/payment", name: "PAGE 7 - PaymentErrorScreen", description: "Échec paiement avec alternatives", status: 'created', phase: 'MVP', lot: "Fondations" },

    // Lot 2 — Onboarding Complet
    { path: "/welcome", name: "PAGE 8 - WelcomeScreen", description: "Page d'accueil première visite", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/onboarding/promesses-particulier", name: "PAGE 9 - PromisesParticularScreen", description: "Promesses pour particuliers + StepProgressBar standardisé", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/onboarding/promesses-pro", name: "PAGE 10 - PromisesProScreen", description: "Promesses pour professionnels", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/permissions/notifications", name: "PAGE 11 - NotificationPermissionScreen", description: "Autorisation notifications", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/auth/register", name: "PAGE 12 - SignUpScreen", description: "Création compte", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/auth/verify-otp", name: "PAGE 13 - OTPVerificationScreen", description: "Vérification code SMS (barre d'étapes supprimée - écran unique)", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/auth/success", name: "PAGE 14 - AuthSuccessScreen", description: "Confirmation authentification", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/onboarding/services", name: "PAGE 15 - ServiceFamiliesScreen", description: "Présentation 10 familles", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { path: "/onboarding/discovery", name: "PAGE 16 - AppDiscoveryScreen", description: "Navigation libre limitée", status: 'created', phase: 'MVP', lot: "Onboarding" },
    { 
      path: "/profile/type", 
      name: "PAGE 17 - ProfileTypeScreen", 
      description: "Choix Particulier/Professionnel (écran unique)", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding"
    },
    { 
      path: "/profile/setup-particulier", 
      name: "PAGE 18 - ProfileFormParticularScreen", 
      description: "Formulaire profil particulier 4 étapes + StepProgressBar standardisé", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Identité", path: "/profile/setup-particulier?step=1" },
        { step: 2, name: "Contact", path: "/profile/setup-particulier?step=2" },
        { step: 3, name: "Adresse", path: "/profile/setup-particulier?step=3" },
        { step: 4, name: "Préférences", path: "/profile/setup-particulier?step=4" }
      ]
    },
    { 
      path: "/profile/setup-pro", 
      name: "PAGE 19 - ProfileFormProScreen", 
      description: "Formulaire profil professionnel (écran unique, pas d'étapes)", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding"
    },
    { 
      path: "/auth/create-pin", 
      name: "PAGE 20 - PinCreationScreen", 
      description: "Création code PIN sécurisé + StepProgressBar standardisé", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Création PIN", path: "/auth/create-pin?step=1" },
        { step: 2, name: "Confirmation", path: "/auth/create-pin?step=2" },
        { step: 3, name: "Succès", path: "/auth/create-pin?step=3" }
      ]
    },
    { 
      path: "/auth/create-pin-pro", 
      name: "PAGE 21 - PinCreationProScreen", 
      description: "PIN renforcé professionnel 6 chiffres + StepProgressBar standardisé", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Création PIN Pro", path: "/auth/create-pin-pro" },
        { step: 2, name: "Confirmation", path: "/auth/create-pin-pro" },
        { step: 3, name: "Succès", path: "/auth/create-pin-pro" }
      ]
    },
    { 
      path: "/profile/setup-success", 
      name: "PAGE 22 - ProfileSetupSuccessScreen", 
      description: "Confirmation création profil avec animations", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Succès", path: "/profile/setup-success" },
        { step: 2, name: "Redirection", path: "/profile/setup-success" }
      ]
    },
    { 
      path: "/groups/join", 
      name: "PAGE 23 - JoinGroupScreen", 
      description: "Rejoindre groupe DIAMANT ou personnalisé", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Sélection groupe", path: "/groups/join" },
        { step: 2, name: "Confirmation", path: "/groups/join" }
      ]
    },
    { 
      path: "/group/integration/success", 
      name: "PAGE 24 - GroupIntegrationSuccessScreen", 
      description: "Confirmation intégration groupe DIAMANT avec animations", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Animation succès", path: "/group/integration/success" },
        { step: 2, name: "Avantages groupe", path: "/group/integration/success" },
        { step: 3, name: "Transition abonnement", path: "/group/integration/success" }
      ]
    },
    { 
      path: "/subscriptions/plans", 
      name: "PAGE 25 - SubscriptionPlansScreen", 
      description: "Choix formules abonnement avec comparatif détaillé", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Présentation plans", path: "/subscriptions/plans" },
        { step: 2, name: "Comparatif détaillé", path: "/subscriptions/plans" },
        { step: 3, name: "FAQ & CTA final", path: "/subscriptions/plans" }
      ]
    },
    { 
      path: "/payments/subscription", 
      name: "PAGE 26 - PaymentSubscriptionScreen", 
      description: "Paiement abonnement avec moyens de paiement locaux", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Récap plan", path: "/payments/subscription" },
        { step: 2, name: "Moyens de paiement", path: "/payments/subscription" },
        { step: 3, name: "Confirmation", path: "/payments/subscription" }
      ]
    },
    { 
      path: "/subscriptions/active", 
      name: "PAGE 27 - SubscriptionActiveScreen", 
      description: "Confirmation activation abonnement avec animations et confettis", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Onboarding",
      slides: [
        { step: 1, name: "Animation succès", path: "/subscriptions/active" },
        { step: 2, name: "Bénéfices débloqués", path: "/subscriptions/active" },
        { step: 3, name: "Actions rapides", path: "/subscriptions/active" }
      ]
    },

    // Lot 3 — Profils & Sous-comptes
    { 
      path: "/profile/home", 
      name: "PAGE 28 - UserProfileScreen", 
      description: "Dashboard profil utilisateur avec sous-comptes et statistiques", 
      status: 'created', 
      phase: 'MVP', 
      lot: "Profils",
      slides: [
        { step: 1, name: "Profil principal", path: "/profile/home" },
        { step: 2, name: "Gestion sous-comptes", path: "/profile/home" },
        { step: 3, name: "Statistiques", path: "/profile/home" }
      ]
    },
    { path: "/profile/subaccounts/adult/new", name: "CreateSubAccountAdultScreen", description: "Création sous-compte adulte", status: 'placeholder', phase: 'MVP', lot: "Profils" },
    { path: "/profile/subaccounts/child/new", name: "CreateSubAccountChildScreen", description: "Création sous-compte enfant", status: 'placeholder', phase: 'MVP', lot: "Profils" },
    { path: "/profile/collaborators/new", name: "CreateCollaboratorScreen", description: "Création collaborateur pro", status: 'placeholder', phase: 'MVP', lot: "Profils" },
    { path: "/profile/updated", name: "ProfileUpdatedScreen", description: "Confirmation mise à jour profil", status: 'placeholder', phase: 'MVP', lot: "Profils" },
    { path: "/profile/edit", name: "ProfileEditScreen", description: "Modification profil utilisateur", status: 'placeholder', phase: 'MVP', lot: "Profils" },
    { path: "/auth/forgot-password", name: "ForgotPasswordScreen", description: "Récupération PIN oublié", status: 'placeholder', phase: 'MVP', lot: "Profils" },

    // Lot 4 — Navigation Principale & Accueil
    { path: "/app/tabs", name: "TabNavigationContainer", description: "Container onglets principaux", status: 'placeholder', phase: 'MVP', lot: "Navigation" },
    { path: "/home", name: "HomeScreen", description: "Accueil personnalisé", status: 'created', phase: 'MVP', lot: "Navigation" },
    { path: "/home-pro", name: "HomeProScreen", description: "Version professionnelle accueil", status: 'placeholder', phase: 'MVP', lot: "Navigation" },
    { path: "/services", name: "ServicesHubScreen", description: "Hub des 10 familles", status: 'placeholder', phase: 'MVP', lot: "Navigation" },
    { path: "/auth/pin", name: "PinSecurityScreen", description: "Écran sécurité PIN", status: 'placeholder', phase: 'MVP', lot: "Navigation" },
    { path: "/notifications", name: "NotificationCenterScreen", description: "Centre notifications", status: 'placeholder', phase: 'MVP', lot: "Navigation" },
    { path: "/settings", name: "SettingsScreen", description: "Paramètres compte", status: 'placeholder', phase: 'MVP', lot: "Navigation" },

    // Lot 5 — Transverses Essentiels
    { path: "/actions", name: "ActionsListScreen", description: "Liste actions/commandes", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/actions/:id", name: "ActionDetailScreen", description: "Détail action avec QR code", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/payments/checkout", name: "PaymentModal", description: "Paiement universel", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/payments/confirm", name: "PaymentConfirmationModal", description: "Confirmation paiement", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/receipts/:id", name: "ReceiptScreen", description: "Reçu détaillé avec QR code", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/delivery/confirm", name: "ServiceValidationScreen", description: "Validation prestation", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/reviews/new", name: "ServiceReviewScreen", description: "Évaluation service", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/scanner", name: "QRScannerScreen", description: "Scanner QR universel", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/scanner/result", name: "QRScanResultScreen", description: "Résultat scan", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/help", name: "HelpCenterScreen", description: "FAQ et support client", status: 'placeholder', phase: 'MVP', lot: "Transverses" },
    { path: "/errors/server", name: "ServerErrorScreen", description: "Erreur serveur", status: 'placeholder', phase: 'MVP', lot: "Transverses" },

    // Lot 6 — Restauration Complète
    { path: "/restauration", name: "RestaurantSelectionScreen", description: "Sélection famille", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/welcome", name: "RestaurantWelcomeScreen", description: "Bienvenue restauration", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/advantages", name: "RestaurantAdvantagesScreen", description: "Avantages (-50%)", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/hub", name: "RestaurantHubScreen", description: "Hub 4 sous-familles", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/types", name: "RestaurantTypeListScreen", description: "Restaurants par type", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/restaurants", name: "RestaurantListScreen", description: "Liste restaurants", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/restaurant/:id", name: "RestaurantDetailScreen", description: "Fiche restaurant", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/datetime", name: "ReservationDateTimeScreen", description: "Choix date/heure", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/menu", name: "ReservationMenuScreen", description: "Choix menu/plats", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/plat/:id", name: "DishDetailScreen", description: "Fiche plat détaillée", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/recap", name: "ReservationSummaryScreen", description: "Récapitulatif réservation", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/processing", name: "ReservationProcessingScreen", description: "Réservation en traitement", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/confirmed", name: "ReservationConfirmedScreen", description: "Réservation confirmée", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/reserver/rejected", name: "ReservationRejectedScreen", description: "Réservation non confirmée", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/onsite/:id", name: "ReservationOnSiteScreen", description: "Récapitulatif sur site", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/livraison/info", name: "DeliveryInfoScreen", description: "Info service livraison", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/livraison/menu", name: "DeliveryMenuScreen", description: "Menu livraison", status: 'placeholder', phase: 'MVP', lot: "Restauration" },
    { path: "/restauration/sur-place", name: "OrderOnSiteScreen", description: "Commander sur place", status: 'placeholder', phase: 'MVP', lot: "Restauration" },

    // Lot 7 — Supermarché & Marché
    { path: "/courses", name: "SupermarketSelectionScreen", description: "Sélection famille", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/welcome", name: "SupermarketWelcomeScreen", description: "Bienvenue famille", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/advantages", name: "SupermarketAdvantagesScreen", description: "Avantages (-50%)", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/hub", name: "SupermarketHubScreen", description: "Hub 5 sous-familles", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/enseignes", name: "StoreListScreen", description: "Liste enseignes", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/enseigne/:id", name: "StoreDetailScreen", description: "Fiche enseigne", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/produits", name: "ProductListScreen", description: "Liste produits par rayon", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/produit/:id", name: "ProductDetailScreen", description: "Fiche produit", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/panier", name: "CartScreen", description: "Panier avec optimisations", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/courses/facture", name: "DetailedInvoiceScreen", description: "Facture détaillée", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/boutiques/facture", name: "ClubOStoreInvoiceScreen", description: "Facture Jour du Marché", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/boutiques/livraison/choix", name: "DeliveryOptionScreen", description: "Choix livraison", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/boutiques/livraison/domicile", name: "DeliveryAddressScreen", description: "Adresse livraison", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },
    { path: "/boutiques/livraison/relais", name: "PickupPointScreen", description: "Infos point relais", status: 'placeholder', phase: 'MVP', lot: "Supermarché" },

    // Lot 8 — IA "O+" v1
    { path: "/ai/chat", name: "AIChatModal", description: "Chat IA contextuel", status: 'placeholder', phase: 'MVP', lot: "IA O+" },
    { path: "/ai/alerts", name: "AIAlertsScreen", description: "Centre alertes IA", status: 'placeholder', phase: 'MVP', lot: "IA O+" },
    { path: "/ai/recommendations", name: "AIRecommendationsScreen", description: "Hub recommandations", status: 'placeholder', phase: 'MVP', lot: "IA O+" },
    { path: "/support/contact", name: "ContactSupportScreen", description: "Contact support", status: 'placeholder', phase: 'MVP', lot: "IA O+" },

    // PHASE 2 - EXTENSION SERVICES (50 écrans)
    // Lot 9 — Simulateur d'Économies
    { path: "/simulateur", name: "SimulatorSelectionScreen", description: "Accès simulateur", status: 'coming-soon', phase: 'Extension', lot: "Simulateur" },
    { path: "/simulateur/welcome", name: "SimulatorWelcomeScreen", description: "Bienvenue simulateur", status: 'coming-soon', phase: 'Extension', lot: "Simulateur" },
    { path: "/simulateur/mode", name: "SimulatorModeScreen", description: "Mode simulation", status: 'coming-soon', phase: 'Extension', lot: "Simulateur" },
    { path: "/simulateur/panier", name: "SimulatorCartScreen", description: "Panier virtuel", status: 'coming-soon', phase: 'Extension', lot: "Simulateur" },
    { path: "/simulateur/resultat", name: "SimulatorResultScreen", description: "Facture simulation", status: 'coming-soon', phase: 'Extension', lot: "Simulateur" },

    // Lot 10 — Hébergement
    { path: "/hebergement", name: "AccommodationSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/welcome", name: "AccommodationWelcomeScreen", description: "Bienvenue", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/advantages", name: "AccommodationAdvantagesScreen", description: "Avantages (-30%)", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/hub", name: "AccommodationHubScreen", description: "Hub 3 sous-familles", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/hotels", name: "HotelListScreen", description: "Liste hôtels", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/hotel/:id", name: "HotelDetailScreen", description: "Fiche hôtel", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/tickets/type", name: "RoomTicketsScreen", description: "Tickets par type chambre", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/tickets/chambre/:id", name: "SpecificRoomTicketsScreen", description: "Tickets chambre spécifique", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/panier", name: "HotelCartScreen", description: "Panier tickets hôtel", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/processing", name: "HotelOrderProcessingScreen", description: "Commande en traitement", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/confirmed", name: "HotelOrderConfirmedScreen", description: "Commande confirmée", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/rejected", name: "HotelOrderRejectedScreen", description: "Tickets indisponibles", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },
    { path: "/hebergement/onsite/:id", name: "HotelOnSiteScreen", description: "Récapitulatif check-in", status: 'coming-soon', phase: 'Extension', lot: "Hébergement" },

    // Lot 11 — Events & Cinéma
    { path: "/events-cinema", name: "EventsSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/welcome", name: "EventsWelcomeScreen", description: "Bienvenue", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/advantages", name: "EventsAdvantagesScreen", description: "Avantages", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/hub", name: "EventsHubScreen", description: "Hub 2 sous-familles", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/events", name: "EventListScreen", description: "Liste événements", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/event/:id", name: "EventDetailScreen", description: "Fiche événement", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/cinemas", name: "CinemaListScreen", description: "Liste cinémas", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/film/:id", name: "MovieDetailScreen", description: "Fiche film/séance", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/panier", name: "EventsCartScreen", description: "Panier commun", status: 'coming-soon', phase: 'Extension', lot: "Events" },
    { path: "/events-cinema/onsite/:id", name: "EventsOnSiteScreen", description: "Récapitulatif sur site", status: 'coming-soon', phase: 'Extension', lot: "Events" },

    // Lot 12 — Bien-être & Beauté
    { path: "/bien-etre", name: "WellnessSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/welcome", name: "WellnessWelcomeScreen", description: "Bienvenue famille", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/advantages", name: "WellnessAdvantagesScreen", description: "Avantages services", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/hub", name: "WellnessHubScreen", description: "Hub sous-familles", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/salons", name: "SalonListScreen", description: "Liste salons", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/salon/:id", name: "SalonDetailScreen", description: "Fiche salon", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },
    { path: "/bien-etre/reserver", name: "WellnessReservationScreen", description: "Réservation service", status: 'coming-soon', phase: 'Extension', lot: "Bien-être" },

    // Lot 13 — Gestion de Compte Avancée
    { path: "/profile/change-password", name: "ChangePasswordScreen", description: "Changement PIN", status: 'coming-soon', phase: 'Extension', lot: "Compte" },
    { path: "/profile/payment-methods", name: "ManagePaymentMethodsScreen", description: "Gestion moyens paiement", status: 'coming-soon', phase: 'Extension', lot: "Compte" },
    { path: "/profile/subscription", name: "ManageSubscriptionScreen", description: "Gestion abonnement", status: 'coming-soon', phase: 'Extension', lot: "Compte" },
    { path: "/profile/security", name: "SecuritySettingsScreen", description: "Paramètres sécurité", status: 'coming-soon', phase: 'Extension', lot: "Compte" },
    { path: "/profile/export", name: "DataExportScreen", description: "Export données RGPD", status: 'coming-soon', phase: 'Extension', lot: "Compte" },
    { path: "/profile/delete", name: "AccountDeletionScreen", description: "Suppression compte", status: 'coming-soon', phase: 'Extension', lot: "Compte" },

    // Lot 14 — Recherche & Historique
    { path: "/search", name: "GlobalSearchScreen", description: "Recherche globale avec IA", status: 'coming-soon', phase: 'Extension', lot: "Recherche" },
    { path: "/search/results", name: "SearchResultsScreen", description: "Résultats recherche", status: 'coming-soon', phase: 'Extension', lot: "Recherche" },
    { path: "/filters/advanced", name: "AdvancedFiltersModal", description: "Filtres avancés", status: 'coming-soon', phase: 'Extension', lot: "Recherche" },
    { path: "/history/orders", name: "OrderHistoryScreen", description: "Historique commandes", status: 'coming-soon', phase: 'Extension', lot: "Recherche" },
    { path: "/history/savings", name: "SavingsHistoryScreen", description: "Historique économies", status: 'coming-soon', phase: 'Extension', lot: "Recherche" },

    // Lot 15 — Légal & Conformité
    { path: "/legal/terms", name: "TermsOfServiceScreen", description: "CGU/CGV", status: 'coming-soon', phase: 'Extension', lot: "Légal" },
    { path: "/legal/privacy", name: "PrivacyPolicyScreen", description: "Politique confidentialité", status: 'coming-soon', phase: 'Extension', lot: "Légal" },
    { path: "/legal/consent", name: "ConsentManagementScreen", description: "Gestion consentements", status: 'coming-soon', phase: 'Extension', lot: "Légal" },
    { path: "/update-required", name: "AppUpdateScreen", description: "Mise à jour obligatoire", status: 'coming-soon', phase: 'Extension', lot: "Légal" },

    // PHASE 3 - OPTIMISATION & EXPANSION (53 écrans)
    // Lot 16 — By Night
    { path: "/bynight", name: "ByNightSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/welcome", name: "ByNightWelcomeScreen", description: "Bienvenue", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/advantages", name: "ByNightAdvantagesScreen", description: "Avantages", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/hub", name: "ByNightHubScreen", description: "Hub 2 sous-familles", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/etablissements", name: "BarListScreen", description: "Liste établissements", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/etablissement/:id", name: "BarDetailScreen", description: "Fiche établissement", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/reserver/datetime", name: "BarReservationDateTimeScreen", description: "Réservation date/heure", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/reserver/menu", name: "BarReservationMenuScreen", description: "Commande boissons", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/boisson/:id", name: "DrinkDetailScreen", description: "Fiche produit boisson", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },
    { path: "/bynight/sur-place", name: "BarOnSiteScreen", description: "Commander sur place", status: 'coming-soon', phase: 'Optimisation', lot: "By Night" },

    // Lot 17 — Construction
    { path: "/tech/construction", name: "ConstructionSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/welcome", name: "ConstructionWelcomeScreen", description: "Bienvenue", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/advantages", name: "ConstructionAdvantagesScreen", description: "Avantages", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/hub", name: "ConstructionHubScreen", description: "Hub 10 sous-familles", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/sous-famille/:id", name: "ConstructionSubFamilyScreen", description: "Sous-famille", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/partenaires", name: "PartnerListScreen", description: "Liste partenaires", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/partenaire/:id", name: "PartnerDetailScreen", description: "Fiche partenaire", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/produits", name: "TechnicalProductListScreen", description: "Liste produits techniques", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/produit/:id", name: "TechnicalProductDetailScreen", description: "Fiche produit technique", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },
    { path: "/tech/construction/panier", name: "TechnicalCartScreen", description: "Panier produits techniques", status: 'coming-soon', phase: 'Optimisation', lot: "Construction" },

    // Lot 18 — Automobile
    { path: "/tech/automobile", name: "AutoSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Optimisation', lot: "Automobile" },
    { path: "/tech/automobile/hub", name: "AutoHubScreen", description: "Hub 9 sous-familles", status: 'coming-soon', phase: 'Optimisation', lot: "Automobile" },
    { path: "/tech/automobile/partenaires", name: "AutoPartnerListScreen", description: "Liste partenaires auto", status: 'coming-soon', phase: 'Optimisation', lot: "Automobile" },
    { path: "/tech/automobile/produits", name: "AutoProductListScreen", description: "Liste pièces auto", status: 'coming-soon', phase: 'Optimisation', lot: "Automobile" },
    { path: "/tech/automobile/produit/:id", name: "AutoProductDetailScreen", description: "Fiche pièce auto", status: 'coming-soon', phase: 'Optimisation', lot: "Automobile" },

    // Lot 19 — Électroménager
    { path: "/tech/electromenager", name: "ApplianceSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Optimisation', lot: "Électroménager" },
    { path: "/tech/electromenager/hub", name: "ApplianceHubScreen", description: "Hub 6 sous-familles", status: 'coming-soon', phase: 'Optimisation', lot: "Électroménager" },
    { path: "/tech/electromenager/partenaires", name: "AppliancePartnerListScreen", description: "Liste partenaires", status: 'coming-soon', phase: 'Optimisation', lot: "Électroménager" },
    { path: "/tech/electromenager/produits", name: "ApplianceProductListScreen", description: "Liste produits", status: 'coming-soon', phase: 'Optimisation', lot: "Électroménager" },
    { path: "/tech/electromenager/produit/:id", name: "ApplianceProductDetailScreen", description: "Fiche produit", status: 'coming-soon', phase: 'Optimisation', lot: "Électroménager" },

    // Lot 20 — Vêtement
    { path: "/tech/vetement", name: "ClothingSelectionScreen", description: "Sélection famille", status: 'coming-soon', phase: 'Optimisation', lot: "Vêtement" },
    { path: "/tech/vetement/hub", name: "ClothingHubScreen", description: "Hub segments", status: 'coming-soon', phase: 'Optimisation', lot: "Vêtement" },
    { path: "/tech/vetement/partenaires", name: "ClothingPartnerListScreen", description: "Liste partenaires mode", status: 'coming-soon', phase: 'Optimisation', lot: "Vêtement" },
    { path: "/tech/vetement/produits", name: "ClothingProductListScreen", description: "Liste vêtements", status: 'coming-soon', phase: 'Optimisation', lot: "Vêtement" },
    { path: "/tech/vetement/produit/:id", name: "ClothingProductDetailScreen", description: "Fiche vêtement", status: 'coming-soon', phase: 'Optimisation', lot: "Vêtement" },

    // Lot 21 — Livraison Technique
    { path: "/tech/livraison/choix", name: "TechnicalDeliveryChoiceScreen", description: "Choix livraison", status: 'coming-soon', phase: 'Optimisation', lot: "Livraison Tech" },
    { path: "/tech/livraison/domicile", name: "TechnicalDeliveryAddressScreen", description: "Adresse livraison", status: 'coming-soon', phase: 'Optimisation', lot: "Livraison Tech" },
    { path: "/tech/livraison/relais", name: "TechnicalPickupPointScreen", description: "Point relais", status: 'coming-soon', phase: 'Optimisation', lot: "Livraison Tech" },

    // Lot 22 — IA Avancée & Analytics
    { path: "/ai/dashboard", name: "AIDashboardScreen", description: "Dashboard économies/ROI", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/ai/planificateur", name: "AIPlannerScreen", description: "Planificateur IA", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/ai/comparateur", name: "AIComparatorScreen", description: "Comparateur IA", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/ai/preferences", name: "AIProfilePreferencesScreen", description: "Configuration assistant IA", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/profile/analytics", name: "UserAnalyticsScreen", description: "Centre analytics utilisateur", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/profile/budget", name: "BudgetTrackerScreen", description: "Suivi budget intelligent", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },
    { path: "/profile/savings", name: "SavingsReportScreen", description: "Rapport économies", status: 'coming-soon', phase: 'Optimisation', lot: "IA Avancée" },

    // Lot 23 — Fonctionnalités Sociales
    { path: "/social/comparisons", name: "SocialComparisonsScreen", description: "Benchmarking avec groupe", status: 'coming-soon', phase: 'Optimisation', lot: "Social" },
    { path: "/social/classement", name: "LeaderboardScreen", description: "Classement économies", status: 'coming-soon', phase: 'Optimisation', lot: "Social" },
    { path: "/social/defis", name: "ChallengesScreen", description: "Défis économies", status: 'coming-soon', phase: 'Optimisation', lot: "Social" },
    { path: "/social/partage", name: "SharingScreen", description: "Partage réalisations", status: 'coming-soon', phase: 'Optimisation', lot: "Social" },

    // Lot 24 — Collaboration Pro
    { path: "/collaboration/dashboard", name: "CollaborationDashboardScreen", description: "Dashboard collaboration", status: 'coming-soon', phase: 'Optimisation', lot: "Collaboration" },
    { path: "/collaboration/commandes", name: "TeamOrdersScreen", description: "Commandes équipe", status: 'coming-soon', phase: 'Optimisation', lot: "Collaboration" },
    { path: "/collaboration/budgets", name: "TeamBudgetsScreen", description: "Budgets équipe", status: 'coming-soon', phase: 'Optimisation', lot: "Collaboration" },
    { path: "/collaboration/rapports", name: "TeamReportsScreen", description: "Rapports équipe", status: 'coming-soon', phase: 'Optimisation', lot: "Collaboration" },

    // Lot 25 — Intégrations Avancées
    { path: "/integrations/calendar", name: "CalendarIntegrationScreen", description: "Intégration calendrier", status: 'coming-soon', phase: 'Optimisation', lot: "Intégrations" },
    { path: "/integrations/contacts", name: "ContactsIntegrationScreen", description: "Intégration contacts", status: 'coming-soon', phase: 'Optimisation', lot: "Intégrations" },
    { path: "/integrations/maps", name: "MapsIntegrationScreen", description: "Intégration cartes", status: 'coming-soon', phase: 'Optimisation', lot: "Intégrations" },
    { path: "/integrations/webhooks", name: "WebhooksConfigScreen", description: "Configuration webhooks", status: 'coming-soon', phase: 'Optimisation', lot: "Intégrations" },

    // Lot 26 — Marketing & Fidélisation
    { path: "/marketing/campaigns", name: "CampaignsScreen", description: "Campagnes marketing", status: 'coming-soon', phase: 'Optimisation', lot: "Marketing" },
    { path: "/marketing/loyalty", name: "LoyaltyProgramScreen", description: "Programme fidélité", status: 'coming-soon', phase: 'Optimisation', lot: "Marketing" },
    { path: "/marketing/referrals", name: "ReferralProgramScreen", description: "Programme parrainage", status: 'coming-soon', phase: 'Optimisation', lot: "Marketing" },
    { path: "/marketing/offers", name: "PersonalizedOffersScreen", description: "Offres personnalisées", status: 'coming-soon', phase: 'Optimisation', lot: "Marketing" },

    // Lot 27 — Analytics & Reporting
    { path: "/analytics/overview", name: "AnalyticsOverviewScreen", description: "Vue d'ensemble analytics", status: 'coming-soon', phase: 'Optimisation', lot: "Analytics" },
    { path: "/analytics/performance", name: "PerformanceMetricsScreen", description: "Métriques performance", status: 'coming-soon', phase: 'Optimisation', lot: "Analytics" },
    { path: "/analytics/insights", name: "InsightsScreen", description: "Insights et tendances", status: 'coming-soon', phase: 'Optimisation', lot: "Analytics" },
    { path: "/analytics/exports", name: "DataExportsScreen", description: "Exports de données", status: 'coming-soon', phase: 'Optimisation', lot: "Analytics" }
  ];

  const phases = Array.from(new Set(pages.map(page => page.phase)));
  const lots = Array.from(new Set(pages.map(page => page.lot)));

  const navigateTo = (path: string) => {
    console.log('🔀 SuperAdminMenu Navigation vers:', path);
    setLocation(path);
    setIsOpen(false);
  };

  const navigateToStep = (path: string, step: number) => {
    const fullPath = `${path}?step=${step}`;
    console.log('🎯 SuperAdminMenu Navigation étape vers:', fullPath);
    
    // Forcer la navigation même si on est déjà sur la même page
    if (window.location.pathname === path.split('?')[0]) {
      // On est sur la même page, juste changer l'URL et déclencher un événement
      window.history.pushState(null, '', fullPath);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      // Navigation vers une nouvelle page
      setLocation(fullPath);
    }
    setIsOpen(false);
  };

  const isActivePage = (pagePath: string) => {
    return currentLocation === pagePath;
  };

  const isActiveStep = (pagePath: string, step: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    const currentStep = parseInt(urlParams.get('step') || '1');
    return currentLocation === pagePath && currentStep === step;
  };

  const findActivePage = () => {
    return pages.find(page => isActivePage(page.path));
  };

  const getStatusColor = (status: Page['status']) => {
    switch (status) {
      case 'created': return 'text-green-400';
      case 'placeholder': return 'text-yellow-400';
      case 'coming-soon': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBadge = (status: Page['status']) => {
    switch (status) {
      case 'created': return '✓';
      case 'placeholder': return '○';
      case 'coming-soon': return '○';
      default: return '○';
    }
  };

  return (
    <>
      {/* Bouton toggle pour masquer/afficher le menu - DÉPLAÇABLE - TOUJOURS VISIBLE */}
      <motion.button
        drag
        dragElastic={0.1}
        dragMomentum={false}
        initial={{ x: 0, y: 0 }}
        onClick={() => setIsVisible(!isVisible)}
        className={`fixed top-2 right-2 z-[9999] p-2 rounded-lg shadow-lg transition-all duration-200 text-xs font-mono cursor-move ${
          isVisible 
            ? 'bg-purple-600 hover:bg-purple-700 text-white' 
            : 'bg-gray-600 hover:bg-gray-500 text-gray-300'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        whileDrag={{ scale: 1.05 }}
        data-testid="menu-visibility-toggle"
        title={isVisible ? "Masquer le menu admin" : "Afficher le menu admin"}
      >
        {isVisible ? (
          <EyeIcon className="w-4 h-4" />
        ) : (
          <div className="relative">
            <EyeIcon className="w-4 h-4 opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-5 h-0.5 bg-gray-300 rotate-45"></div>
            </div>
          </div>
        )}
      </motion.button>

      {/* Bouton flottant SUPER ADMIN déplaçable */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            drag
            dragElastic={0.1}
            dragMomentum={false}
            initial={{ x: 16, y: 16, opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(!isOpen)}
            className="fixed top-4 left-4 z-50 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-colors cursor-move"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            whileDrag={{ scale: 1.05 }}
            data-testid="super-admin-toggle"
          >
            {isOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <CogIcon className="w-6 h-6" />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Menu déroulant */}
      <AnimatePresence>
        {isVisible && isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -400 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 left-0 h-screen w-48 bg-gray-900 text-white shadow-2xl z-40 overflow-y-auto"
            data-testid="super-admin-menu"
          >
            {/* Header */}
            <div className="bg-red-600 p-2">
              <h2 className="text-sm font-bold font-manrope">🔧 ADMIN</h2>
              <p className="text-red-100 text-xs">Club O</p>
            </div>

            {/* Stats */}
            <div className="p-2 bg-gray-800 border-b border-gray-700">
              <div className="grid grid-cols-3 gap-1 text-center text-xs">
                <div>
                  <div className="text-green-400 font-bold text-xs">
                    {pages.filter(p => p.status === 'created').length}
                  </div>
                  <div className="text-gray-400 text-xs">OK</div>
                </div>
                <div>
                  <div className="text-yellow-400 font-bold text-xs">
                    {pages.filter(p => p.status === 'placeholder').length}
                  </div>
                  <div className="text-gray-400 text-xs">Wait</div>
                </div>
                <div>
                  <div className="text-gray-400 font-bold text-xs">{pages.length}</div>
                  <div className="text-gray-400 text-xs">Tot</div>
                </div>
              </div>
            </div>

            {/* Navigation par phase et lot */}
            <div className="p-2 space-y-3 max-h-96 overflow-y-auto" ref={constraintsRef}>
              {phases.map(phase => (
                <div key={phase}>
                  <h3 className="text-xs font-bold text-white mb-2 bg-gray-700 px-2 py-1 rounded">
                    {phase} ({pages.filter(p => p.phase === phase).length})
                  </h3>
                  {lots
                    .filter(lot => pages.some(p => p.phase === phase && p.lot === lot))
                    .map(lot => (
                      <div key={lot} className="mb-3">
                        <h4 className="text-xs font-semibold text-gray-300 mb-1 border-b border-gray-700 pb-1">
                          {lot}
                        </h4>
                        <div className="space-y-1">
                          {pages
                            .filter(page => page.phase === phase && page.lot === lot)
                            .map((page) => (
                              <div key={page.path} className="space-y-1">
                                <motion.button
                                  onClick={() => navigateTo(page.path)}
                                  className={`w-full text-left p-1 rounded transition-colors group ${
                                    isActivePage(page.path) 
                                      ? 'bg-club-o-orange border-l-2 border-club-o-orange shadow-lg' 
                                      : 'bg-gray-800 hover:bg-gray-700'
                                  }`}
                                  whileHover={{ x: 2 }}
                                  data-testid={`admin-nav-${page.path.replace(/\//g, '-')}`}
                                >
                                  <div className="flex items-center gap-1">
                                    <span className={`text-xs ${
                                      isActivePage(page.path) ? 'text-white' : getStatusColor(page.status)
                                    }`}>
                                      {getStatusBadge(page.status)}
                                    </span>
                                    <span className={`font-medium text-xs truncate ${
                                      isActivePage(page.path) ? 'text-white font-bold' : 'group-hover:text-white'
                                    }`}>
                                      {page.name.replace('Screen', '')}
                                    </span>
                                  </div>
                                  <p className={`text-xs truncate ${
                                    isActivePage(page.path) ? 'text-orange-100' : 'text-gray-400 group-hover:text-gray-300'
                                  }`}>
                                    {page.description.substring(0, 20)}...
                                  </p>
                                </motion.button>
                                
                                {/* Accès direct aux étapes (SANS CONDITIONS) */}
                                {page.slides && page.slides.length > 0 && (
                                  <div className="pl-2 space-y-1">
                                    <div className="text-xs text-purple-300 font-semibold">Étapes:</div>
                                    <div className="grid grid-cols-4 gap-1">
                                      {page.slides.map((slide) => (
                                        <motion.button
                                          key={slide.step}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            if (slide.path) {
                                              navigateTo(slide.path);
                                            } else {
                                              navigateToStep(page.path, slide.step);
                                            }
                                          }}
                                          className={`px-2 py-1 rounded text-xs transition-all duration-200 font-medium shadow-sm cursor-pointer ${
                                            isActiveStep(page.path, slide.step)
                                              ? 'bg-orange-600 hover:bg-orange-500 text-white border-2 border-orange-400'
                                              : 'bg-purple-600 hover:bg-purple-500 text-white'
                                          }`}
                                          whileHover={{ scale: 1.05 }}
                                          whileTap={{ scale: 0.95 }}
                                          data-testid={`step-${slide.step}-${page.name}`}
                                        >
                                          {slide.step}
                                        </motion.button>
                                      ))}
                                    </div>
                                    <div className="text-xs text-gray-400 italic">
                                      Accès direct sans conditions
                                    </div>
                                  </div>
                                )}
                              </div>

                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </div>

            {/* Footer avec infos */}
            <div className="p-2 bg-gray-800 border-t border-gray-700 mt-auto">
              <div className="text-xs text-gray-400">
                <div className="mb-1">
                  <strong className="text-white text-xs">Club O - 191 Pages</strong>
                </div>
                <div className="text-xs">
                  ✅ {pages.filter(p => p.status === 'created').length} créées
                </div>
                <div className="text-xs">
                  🔄 {pages.filter(p => p.status === 'placeholder').length} en attente
                </div>
                <div className="text-xs">
                  📋 {pages.filter(p => p.status === 'coming-soon').length} prévues
                </div>
                <div className="mt-1 text-yellow-400 text-xs">
                  ⚡ ADMIN actif
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay pour fermer le menu */}
      <AnimatePresence>
        {isVisible && isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-50 z-30"
            data-testid="super-admin-overlay"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default SuperAdminMenu;