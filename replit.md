# Overview

Club O is a premium services application designed to provide users with a unified platform for accessing various lifestyle services, including supermarkets, fast food, restaurants, hotels, nightlife, events, construction, automotive, and fashion. The project aims to offer a sophisticated user experience, starting with a unique "Tennis Ball Genesis" splash screen animation using official Club O assets.

## Recent Changes
- PAGE 28 (UserProfileScreen): Created comprehensive user profile dashboard with header showing user info, plan status, and total savings; sub-accounts management with swipeable cards for active/suspended accounts; statistics section with savings, transactions, and account metrics; recent activity feed; FAB for quick account creation; full orange theme integration
- PAGE 27 (SubscriptionActiveScreen): Updated navigation to redirect to UserProfileScreen for both "Create Sub-accounts" and "Explore Services" buttons
- SuperAdminMenu: Updated with PAGE 28 complete status, description, and slide structure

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