# Overview

Club O is a premium services application that provides users with a unified platform for accessing various lifestyle services. The application features a sophisticated splash screen with "Tennis Ball Genesis" animation using official Club O assets and is designed to offer multiple service categories including supermarkets, fast food, restaurants, hotels, nightlife, events, construction, automotive, and fashion services. The project uses a modern web stack with React, TypeScript, and Tailwind CSS for the frontend, with an Express.js backend and PostgreSQL database.

## Recent Changes

- **Uniformisation arrière-plan dégradé violet** (August 17, 2025): Application du dégradé violet `radial-gradient(circle at center, #492884, #1C1636)` sur toutes les pages principales (1-7, 11-14) pour cohérence visuelle. Toutes les pages d'authentification, d'onboarding, d'erreurs et de maintenance utilisent maintenant le même arrière-plan premium Club O.

- **Menu SUPER ADMIN complet** (August 17, 2025): Menu flottant déplaçable avec toutes les 191 pages de l'application Club O organisées par Phase (MVP/Extension/Optimisation) et Lot. Interface compacte avec statuts visuels (✓ créé, ○ en attente, ○ prévu) et navigation directe vers chaque page. Le menu se met automatiquement à jour quand une nouvelle page est créée.

- **Page 1 - SplashScreen statique** (August 17, 2025): Écran de démarrage fixe avec le logo Club O 2025 en taille doublée. Animation de fondu du logo (3 secondes) et message de bienvenue (à 6 secondes). Pas de redirection automatique - l'utilisateur reste sur cet écran. Page home supprimée selon les instructions utilisateur.

- **Page 2 - MaintenanceScreen** (August 17, 2025): Page de maintenance Club O entièrement fonctionnelle convertie depuis HTML vers React TypeScript. Interface responsive avec logo, statut des services, timer de vérification automatique, boutons d'action avec animations Framer Motion. Gestion des états isRetrying et timeAgo avec mise à jour en temps réel. Animations pulse-glow pour les éléments interactifs.

- **Page 3 - ErrorBoundaryScreen** (August 17, 2025): Page de gestion d'erreurs critiques convertie depuis HTML vers React TypeScript. Interface avec icône triangle d'alerte animée, panel de débogage extensible, copie des informations techniques, boutons de rechargement et retour avec animations Framer Motion. Feedback haptique intégré et support technique accessible.

- **Page 4 - ConsentScreen** (August 17, 2025): Page de consentement RGPD/cookies convertie depuis HTML vers React TypeScript. Interface avec 4 catégories de données (Essentielles, Analytics, Marketing, IA), toggles animés fonctionnels, badges "Requis" et "Premium", état de sauvegarde avec spinner et confirmation. Respect des contraintes RGPD avec gestion granulaire des préférences.

- **PAGE 5 - PermissionsScreen** (August 17, 2025): Page d'autorisations système convertie depuis HTML vers React TypeScript. Interface avec 4 permissions (Notifications, Appareil Photo, Localisation, Stockage), toggles animés fonctionnels, statuts "Recommandé" et "Optionnel", bénéfices détaillés par permission. Permission Stockage pour sauvegarder reçus, télécharger bons d'achat et conserver documents hors ligne. Section confidentialité et boutons d'action avec animations Framer Motion. Scroll automatique vers le haut intégré.

- **PAGE 6 - NetworkErrorScreen** (August 17, 2025): Page d'erreur réseau convertie depuis HTML vers React TypeScript. Interface avec icône WifiOff animée, point orbital en mouvement, barres de signal colorées, système de retry automatique avec limite (5 tentatives), timer de dernière tentative, statuts de connexion animés, boutons "Réessayer" et "Paramètres réseau", alternatives hors-ligne. Utilise icônes Lucide React cohérentes.

- **PAGE 7 - PaymentErrorScreen** (August 17, 2025): Page d'erreur de paiement convertie depuis HTML vers React TypeScript. Interface modale avec icône CreditCard + X overlay animée, 4 méthodes de paiement alternatives avec vrais logos image (Wave, Orange Money, MTN MoMo, Visa) importés directement des fichiers fournis, boutons "Réessayer paiement" avec spinner et "Contacter support", animation shake de l'icône d'erreur. Section "Détails de l'erreur" extensible avec code d'erreur, référence, horodatage, raison et fournisseur, bouton de copie de référence. Design backdrop blur et animations d'entrée spring. Utilise icônes Lucide React cohérentes.

- **PAGE 8 - WelcomeScreen** (August 17, 2025): Page d'accueil première visite convertie depuis HTML vers React TypeScript. Interface premium blanc avec logo Club O 2025 officiel animé (logo PNG avec échelle 150%), 3 bénéfices (Économies, Sécurité, Communauté) avec icônes Lucide React (Zap, Shield, Users), 4 services populaires avec icônes Heroicons, section CTA avec boutons d'action. Titre "Bienvenue dans le Club" et badge promo "Jusqu'à 50% d'économies possible sur vos achats de tous les jours". Animations d'arrière-plan supprimées pour un design plus épuré.

- **PAGE 9 - PromisesParticularScreen** (August 17, 2025): Page onboarding promesses particuliers convertie depuis HTML vers React TypeScript. Interface slider 3 écrans (Économies 50%, IA personnalisée, Famille) avec navigation automatique et manuelle. Gradients colorés par slide (purple, orange, blue), animations orbitales et badges dynamiques, pagination dots interactive, bouton "Continuer" en bas. Route `/onboarding/promesses-particulier` avec header logo Club O et compteur "1/3". Images d'arrière-plan en filigrane pour chaque slide avec optimisation web (qualité 85%, format 1920x1080).

- **PAGE 10 - PromisesProScreen** (August 17, 2025): Page onboarding promesses professionnels convertie depuis HTML vers React TypeScript. Interface slider 3 écrans (ROI Immédiat 40%, Gestion d'Équipe, IA Business) avec auto-avancement toutes les 5 secondes et images d'arrière-plan personnalisées pour chaque slide. Slide 1: femme d'affaires avec laptop, Slide 2: équipe en réunion avec graphiques, Slide 3: homme d'affaires avec smartphone analytics. Images pleine page avec overlay 90% opacité pour lisibilité. Animations pulse-glow sur icônes, métriques interactives avec hover effects, features cards pour la gestion d'équipe, stats gradient pour l'IA. Header "Club O Business" avec logo Club O officiel animé (échelle 1.5x avec pulsation), footer avec 2 boutons CTA et pricing "25 000 FCFA/mois". Arrière-plan gris clair (bg-gray-300) appliqué pour toutes les pages professionnelles. Route `/onboarding/promesses-pro` entièrement responsive.

- **PAGE 12 - SignUpScreen** (August 17, 2025): Page création de compte convertie depuis HTML vers React TypeScript. Interface avec 3 options SSO (Google, Apple, Facebook) avec logos officiels et animations hover, formulaire téléphone avec validation temps réel, préfixe +225 pour Côte d'Ivoire, icône checkmark animée. Logo Club O blanc officiel statique en grande taille, fond violet Club O (#1C1636), textes blancs pour contraste optimal. Bouton "Continuer" avec états disabled/loading, liens CGU/Politique Confidentialité, lien "Se connecter" en orange. Design mobile-first avec responsive breakpoints, animations Framer Motion pour interactions fluides. Route `/auth/register` avec validation téléphone 8+ caractères.

- **PAGE 13 - OTPVerificationScreen** (August 17, 2025): Page vérification code OTP convertie depuis HTML vers React TypeScript. Interface avec 6 champs input pour code à 6 chiffres, validation temps réel, focus automatique, gestion backspace et collage de code. Timer circulaire animé 30 secondes avec bouton "Renvoyer le code", simulation d'erreur avec animation shake pour code incorrect. Boutons "Vérifier le code" avec spinner de loading et "Modifier le numéro". Section sécurité avec icône info et rappel expiration 5 minutes. Design card centré sur fond violet Club O (#1C1636), icône Shield avec badge orange, animations Framer Motion d'entrée. Route `/auth/verify-otp` avec gestion états complet (vérification, erreur, timer).

- **PAGE 14 - AuthSuccessScreen** (August 17, 2025): Page confirmation authentification réussie convertie depuis HTML vers React TypeScript. Interface immersive avec gradient radial violet Club O, animation checkmark central avec cercle blanc et icône Check violette, orbital glow orange rotatif. Particules orbitales multiples avec vitesses différentes, textes d'animation séquentielle "Authentification réussie !" et "Bienvenue dans Club O". Progress ring circulaire orange auto-animé 2 secondes pour transition automatique. Feedback haptique au chargement et clic, indication "Touchez pour continuer" avec icône main. Support clavier (Entrée/Espace), responsive mobile avec ajustements tailles. Route `/auth/success` avec animations Framer Motion sophistiquées et CSS keyframes pour pulse effect.

- **PAGE 15 - ServiceFamiliesScreen** (August 17, 2025): Page découverte familles de services convertie depuis HTML vers React TypeScript. Interface avec header blanc fixe contenant logo Club O et simulateur d'économies (-50%, ~25 000 FCFA/mois). Grille responsive de 8 familles de services (Restauration, Supermarché, Hébergement, By Night, Events & Cinéma, Construction, Automobile, Mode & Lifestyle) avec cartes interactives. Chaque carte affiche icône colorée, badge économies, titre, description, nombre de partenaires et état sélection. Système de sélection multiple avec checkmarks, animations hover/tap, CTA fixe en bas avec compteur sélections. Arrière-plan dégradé violet Club O, route `/onboarding/services` avec animations Framer Motion et transitions fluides.

- **Optimisation Mobile Globale** (August 17, 2025): Toutes les pages (1-8) optimisées pour mobile avec approche mobile-first. Ajustements responsifs des tailles de police, espacement, icônes et boutons. Utilisation des breakpoints Tailwind (sm:, md:, lg:) pour adaptabilité cross-device. Interface tactile améliorée avec zones de touch optimisées.

# User Preferences

Preferred communication style: Simple, everyday language.
Development approach: Create pages only when user provides specific code and instructions - no preemptive development.
Mobile optimization: Always prioritize mobile-first responsive design for all pages and future development.
Image optimization: All images must be optimized with responsive variants (mobile 414x896, tablet 768x1024, desktop 1920x1080) with progressive quality (75%, 80%, 85%) and metadata stripped for fastest loading times.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for brand theming
- **Animations**: Framer Motion for sophisticated animations, particularly in the splash screen
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation via Hookform resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API structure with `/api` prefix
- **Development**: Hot reloading with tsx for development server
- **Build Process**: esbuild for production builds with bundle optimization

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations with schema-first approach
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple

## Styling and Theming
- **Design System**: Custom color system with brand colors and service-specific palettes
- **Typography**: Inter and Manrope font families loaded from Google Fonts
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Theme Variants**: Dark mode support with CSS custom properties
- **Component Variants**: Class Variance Authority (CVA) for component styling variations

## External Dependencies

### Database and Storage
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-kit**: Migration and schema management tools
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Design
- **@radix-ui/**: Complete suite of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant API for component styling
- **cmdk**: Command palette component for search interfaces
- **embla-carousel-react**: Touch-friendly carousel component

### Animation and Interaction
- **framer-motion**: Production-ready motion library for React animations
- **lucide-react**: Feather-inspired icon library for consistent iconography

### Development and Build Tools
- **vite**: Fast build tool with React plugin and runtime error overlay
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tool integration for Replit environment
- **typescript**: Static type checking with strict configuration
- **postcss**: CSS processing with Tailwind and Autoprefixer plugins

### Form Handling and Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration layer for validation libraries
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Automatic Zod schema generation from Drizzle schemas

### Date and Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Conditional className utility
- **tailwind-merge**: Utility for merging Tailwind CSS classes intelligently