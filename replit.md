# Overview

Club O is a premium services application designed to provide users with a unified platform for accessing various lifestyle services across 10 service families. The application features 191 complete screens organized in 3 development phases with precise chronology and lot structure. Key features include family account management with up to 14 sub-accounts, professional team management, and integrated payment solutions via Mobile Money and Visa cards.

## Application Structure (191 Écrans Total)
- **PHASE 1 - MVP CORE (Must Have)**: 88 écrans - 10 semaines (8 lots)
- **PHASE 2 - EXTENSION SERVICES (Should Have)**: 50 écrans - 8 semaines (7 lots)  
- **PHASE 3 - OPTIMISATION & EXPANSION (Could Have)**: 53 écrans - 6 semaines (6 lots)
- **10 Familles de Services**: Restauration, Hébergement, Supermarché, Bien-être, By Night, Construction, Automobile, Électroménager, Vêtements, Événementiel

## Recent Changes
- **Optimisation Barres d'Étapes**: Suppression barres d'étapes sur écrans single-step (PAGE 19 ProfileFormProScreen, PAGE 13 OTPVerificationScreen) pour interface plus propre
- **Conservation Multi-étapes**: Barres d'étapes maintenues uniquement sur écrans réellement multi-étapes (PAGE 18 ProfileFormParticularScreen 4 étapes, PAGE 20/21 PinCreationScreen 3 étapes)
- **PAGE 19 Correction**: Confirmé que ProfileFormProScreen est un écran unique sans étapes multiples - boutons d'étapes supprimés du menu admin
- **PAGE 17 Correction**: ProfileTypeScreen confirmée comme écran unique de sélection (pas d'étapes navigables) - boutons d'étapes supprimés
- **Menu Flottant Toggle**: Ajout fonctionnalité masquer/afficher icône menu admin avec bouton toggle violet déplaçable et persistance localStorage
- **Menu Flottant Amélioré**: Slide active surlignée en orange, ouverture automatique sur la page active avec scroll centré
- **Logo Club O**: Remplacement du texte "leclub" par le logo officiel Club O avec filtre blanc sur PAGE 19 ProfileFormProScreen
- **Navigation Étapes PAGE 20/21**: Correction navigation des étapes depuis menu flottant avec synchronisation URL et événements PopState pour les deux pages de création PIN
- **Harmonisation Noms Ivoiriens**: Mise à jour complète des données utilisateur - Profil Particulier : Jean KOFFI, Profil Pro : Pierre KONAN (KONAN DIGITAL SARL), sous-comptes avec noms ivoiriens (Awa KOFFI épouse, Kouamé KOFFI enfant)
- **Menu Flottant Amélioré**: Accès direct à toutes les étapes via boutons navigables sans conditions depuis SuperAdminMenu avec animations et code couleur
- **Navigation Directe Étapes**: Système de navigation immédiate vers n'importe quelle étape des pages multi-étapes depuis menu admin
- **Composant StepProgressBar**: Barre progression réutilisable avec animation Framer Motion, couleurs personnalisables, support étapes multiples avec indicateur textuel centré
- **Chronologie Officielle Intégrée**: Structure complète des 191 écrans Club O organisés en 3 phases de développement (MVP Core 88 écrans, Extension Services 50 écrans, Optimisation 53 écrans) avec lots précis et timing
- **Numérotation Pages Corrigée**: PAGE 14 = AuthSuccessScreen (/auth/success) selon chronologie officielle définitive
- **PAGE 14 (AuthSuccessScreen)**: Intégration image d'arrière-plan avec overlay violet Club O pour préserver lisibilité et identité visuelle
- **Animation Splash Screen**: Modifié texte "Bienvenue dans Le Club O" → "Bienvenue !" et optimisé comportement de chargement (barre disparaît quand bouton PASSER apparaît)
- **Animation Intelligence Artificielle**: Supprimé animations orbitales problématiques de la slide 2 page PromisesParticularScreen
- PAGE 28 (UserProfileScreen): Updated with white background and full orange theme conversion; comprehensive user profile dashboard with header showing user info, plan status, and total savings; sub-accounts management with swipeable cards for active/suspended accounts; statistics section with savings, transactions, and account metrics; recent activity feed; FAB for quick account creation
- PAGE 27 (SubscriptionActiveScreen): Updated navigation to redirect to UserProfileScreen for both "Create Sub-accounts" and "Explore Services" buttons
- PAGE 15 (ServiceFamiliesScreen): Ajout options manquantes - Explorer/Simuler/S'inscrire avec accès limité simulateur pour non-membres selon spécifications officielles
- PAGE 16 (AppDiscoveryScreen): Ajout options manquantes - Navigation libre limitée, exploration services, choix profil utilisateur, invitation inscription, exploration avant engagement selon spécifications

# User Preferences

Preferred communication style: Simple, everyday language.
Development approach: Create pages only when user provides specific code and instructions - no preemptive development.
Mobile optimization: Always prioritize mobile-first responsive design for all pages and future development.
Image optimization: All images must be optimized with responsive variants (mobile 414x896, tablet 768x1024, desktop 1920x1080) with progressive quality (75%, 80%, 85%) and metadata stripped for fastest loading times.
SuperAdmin Menu: Always update the floating menu (SuperAdminMenu.tsx) systematically after each page reload/update to reflect current page statuses and progress.

## Club O Service Families (DÉFINITIF - 10 familles officielles avec couleurs Pantone)
1. Restauration (Pantone 7625 C - Rouge-orangé vif #E94B0D)
2. Hébergement (Pantone 2995 C - Bleu clair #00A3E0)
3. Supermarché & Marché (Pantone 361 C - Vert vif #00B04F)
4. Bien-être & Beauté (Pantone 2572 C - Violet doux #8B5CF6)
5. By Night (Pantone 2746 C - Bleu profond #003F7F)
6. Construction / Matériaux (Pantone 1375 C - Orange #FF8C00)
7. Automobile (Pantone 430 C - Gris métal #6C757D)
8. Électroménager (Pantone 7546 C - Bleu-gris #5A7C8A)
9. Vêtements / Mode (Pantone 213 C - Rose vif #E91E63)
10. Événementiel (Pantone 1235 C - Jaune lumineux #FFC107)

### Groupes stylistiques et orientations graphiques
**Lifestyle & Expérience** : Restauration, Hébergement, By Night, Bien-être & Beauté
- Style : Iconographie immersive, atmosphères humaines et conviviales
- Tons chauds et sensoriels, courbes fluides, visuels gourmands

**Consommation & Quotidien** : Supermarché & Marché, Vêtements / Mode, Électroménager
- Style : Pictos clairs, univers pratiques et tendances, visuels "utiles" et accessibles
- Couleurs franches et vives, formes nettes, patterns mode

**Mobilité & Habitat** : Automobile, Construction / Matériaux  
- Style : Lignes droites, pictogrammes fonctionnels, univers de robustesse
- Teintes techniques, motifs géométriques, dynamisme industriel

**Événement & Communauté** : Événementiel (transversal)
- Style : Éléments dynamiques (confettis, rayons, éclats), rassemblement
- Jaune lumineux festif, graphismes collectifs et énergiques

### Règles de mise en œuvre
- Appliquer systématiquement les couleurs Pantone officielles
- Respecter le style graphique spécifique à chaque groupe  
- Maintenir la cohérence avec le gradient violet Club O (#492884 → #1C1636)
- Utiliser les codes couleurs exacts pour tous les nouveaux écrans

## Chronologie Officielle des Écrans Club O (191 Écrans)

### PHASE 1 - MVP CORE (Must Have) - 88 écrans - 10 semaines

#### Lot 1 — Fondations & Infrastructure (Semaine 1)
- **SplashScreen** (/splash) - Écran de démarrage avec logo Club O
- **MaintenanceScreen** (/maintenance) - Page maintenance/mise à jour obligatoire  
- **ErrorBoundaryScreen** (/error) - Gestion erreurs critiques avec CTA retry
- **ConsentScreen** (/consent) - Consentement RGPD/cookies avec gestion granulaire
- **PermissionsScreen** (/permissions) - Gestion permissions système
- **NetworkErrorScreen** (/errors/network) - Erreur réseau avec retry automatique
- **PaymentErrorScreen** (/errors/payment) - Échec paiement avec alternatives

#### Lot 2 — Onboarding Complet (Semaines 1-2)
- **WelcomeScreen** (/welcome) - Page d'accueil première visite
- **PromisesParticularScreen** (/onboarding/promesses-particulier) - Promesses pour particuliers
- **PromisesProScreen** (/onboarding/promesses-pro) - Promesses pour professionnels
- **NotificationPermissionScreen** (/permissions/notifications) - Autorisation notifications (non bloquant)
- **SignUpScreen** (/auth/register) - Création compte (téléphone/SSO Apple/Google/Facebook)
- **OTPVerificationScreen** (/auth/verify-otp) - Vérification code SMS 4-6 caractères
- **AuthSuccessScreen** (/auth/success) - Confirmation authentification réussie
- **ServiceFamiliesScreen** (/onboarding/services) - Présentation 10 familles + simulateur + CTA "Rejoindre"
- **AppDiscoveryScreen** (/onboarding/discovery) - Navigation libre limitée avec invitation inscription
- **ProfileTypeScreen** (/onboarding/profile-type) - Choix Particulier/Professionnel

#### Lot 3 — Profils & Sous-comptes (Semaine 2)
- **UserProfileScreen** (/profile/home) - Dashboard profil + gestion sous-comptes
- **CreateSubAccountAdultScreen** (/profile/subaccounts/adult/new) - Création sous-compte adulte (4 max particulier)
- **CreateSubAccountChildScreen** (/profile/subaccounts/child/new) - Création sous-compte enfant (contrôle parental, 14+ ans)
- **CreateCollaboratorScreen** (/profile/collaborators/new) - Création collaborateur pro (10 max, habilitations)

#### Informations Système Clés
- **191 écrans total** organisés en 21 lots sur 24 semaines
- **4 sous-comptes max particulier**, **10 collaborateurs max professionnel**
- **Paiements**: Mobile Money et Carte Visa uniquement
- **Formules Particulier**: 5k, 10k, 20k FCFA avec essai gratuit  
- **Formules Professionnel**: 25k, 50k, 100k FCFA avec validation admin
- **10 Familles de Services**: Restauration, Hébergement, Supermarché, Bien-être, By Night, Construction, Automobile, Électroménager, Vêtements, Événementiel

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite.
- **Routing**: Wouter for lightweight client-side routing.
- **UI Components**: Radix UI primitives integrated with shadcn/ui.
- **Styling**: Tailwind CSS with custom CSS variables for brand theming.
- **Animations**: Framer Motion for sophisticated animations.
- **State Management**: TanStack Query (React Query) for server state management.
- **Forms**: React Hook Form with Zod validation.

## Backend Architecture
- **Runtime**: Node.js with Express.js.
- **Language**: TypeScript with ESM modules.
- **API Design**: RESTful API structure with `/api` prefix.
- **Build Process**: esbuild for production builds.

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver.
- **ORM**: Drizzle ORM for type-safe operations.
- **Schema Management**: Drizzle Kit for migrations.
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple.

## Styling and Theming
- **Design System**: Official Club O brand system with Pantone color codes for service families. Uniform purple radial gradient (`radial-gradient(circle at center, #492884, #1C1636)`) applied across main application pages, authentication, onboarding, error, and maintenance screens for visual consistency.
- **Service Family Colors**: Each service uses official Pantone colors with specific graphic styles per family group (Lifestyle & Expérience, Consommation & Quotidien, Mobilité & Habitat, Événement & Communauté).
- **Typography**: Inter and Manrope font families.
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints.
- **Theme Variants**: Dark mode support.
- **Component Variants**: Class Variance Authority (CVA) for styling variations.
- **UI/UX Decisions**: Incorporates an extensive Super Admin menu for navigation across 191 pages, organized by development phase (MVP/Extension/Optimization) and Lot, with visual status indicators. Design includes consistent premium Club O branding, animated logos, dynamic content based on user interaction, and detailed error/maintenance screens with real-time updates and haptic feedback. All pages are optimized for mobile-first responsiveness.
- **Logo Standardization**: Club O logo dimensions standardisées à w-24 h-24 avec scale-150 (référence welcome-screen) appliquées sur toutes les pages sauf page 1. Classes CSS: "w-24 h-24 object-contain scale-150"

# External Dependencies

### Database and Storage
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver.
- **drizzle-orm**: Type-safe ORM for PostgreSQL.
- **drizzle-kit**: Migration and schema management.
- **connect-pg-simple**: PostgreSQL session store.

### UI and Design
- **@radix-ui/**: Accessible UI primitives.
- **tailwindcss**: Utility-first CSS framework.
- **class-variance-authority**: Type-safe variant API.
- **cmdk**: Command palette component.
- **embla-carousel-react**: Touch-friendly carousel.

### Animation and Interaction
- **framer-motion**: Motion library for React animations.
- **lucide-react**: Icon library.

### Development and Build Tools
- **vite**: Fast build tool.
- **@replit/vite-plugin-runtime-error-modal**: Development error handling.
- **@replit/vite-plugin-cartographer**: Development tool integration for Replit environment.
- **typescript**: Static type checking.
- **postcss**: CSS processing.

### Form Handling and Validation
- **react-hook-form**: Performant forms.
- **@hookform/resolvers**: Integration layer for validation libraries.
- **zod**: TypeScript-first schema validation.
- **drizzle-zod**: Automatic Zod schema generation.

### Date and Utility Libraries
- **date-fns**: Date utility library.
- **clsx**: Conditional className utility.
- **tailwind-merge**: Utility for merging Tailwind CSS classes.