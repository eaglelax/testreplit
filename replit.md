# Overview

Club O is a premium services application providing a unified platform for accessing various lifestyle services across 10 service families. The application supports family account management (up to 4 sub-accounts for individuals) and professional team management (up to 10 collaborators), with integrated payment solutions via Mobile Money and Visa cards. The project comprises 191 screens organized into three development phases: MVP Core (88 screens), Extension Services (50 screens), and Optimisation & Expansion (53 screens), structured chronologically with precise lots. The business vision is to offer a comprehensive, user-friendly platform for premium lifestyle services, targeting significant market potential through its diverse service offerings and robust account management capabilities.

## Recent Changes (Latest Updates)
- **Suppression Emojis Complète**: Tous les emojis supprimés de l'application (coeurs, diamants, cibles) et remplacés par Heroicons dans PAGE 24 et logs console
- **PAGE 24 Enrichissement**: Ajout informations manquantes - confirmation groupe, message bienvenue expandable, indication profil particulier, adhésion communauté DIAMANT, bouton "→ Souscription abonnement"
- **Correction Images Massive**: 15+ fichiers corrigés pour utiliser images disponibles, résolution erreurs d'imports dans auth-success, sign-up, welcome, promises-pro, payment-subscription, subscription-plans, user-profile, group-integration, app-discovery
- **Message Bienvenue**: Implémentation section "Lire message" expandable avec message administrateur détaillé, avatar admin, horodatage, contenu personnalisé groupe DIAMANT
- **Statut Utilisateur**: Ajout badge "Profil Particulier" et confirmation "Adhésion communauté DIAMANT confirmée" avec indicateurs visuels
- **Stabilité Application**: Application fonctionne parfaitement après correction massive des imports d'images manquantes

# User Preferences

Preferred communication style: Simple, everyday language.
Development approach: Create pages only when user provides specific code and instructions - no preemptive development.
Mobile optimization: Always prioritize mobile-first responsive design for all pages and future development.
Image optimization: All images must be optimized with responsive variants (mobile 414x896, tablet 768x1024, desktop 1920x1080) with progressive quality (75%, 80%, 85%) and metadata stripped for fastest loading times.
SuperAdmin Menu: Always update the floating menu (SuperAdminMenu.tsx) systematically after each page reload/update to reflect current page statuses and progress.
Icons requirement: NO emojis allowed anywhere in the application - all icons must use Heroicons library exclusively.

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
- **Design System**: Official Club O brand system with Pantone color codes for 10 service families (Restauration, Hébergement, Supermarché, Bien-être, By Night, Construction, Automobile, Électroménager, Vêtements, Événementiel). Each service family has specific graphic styles:
    - **Lifestyle & Expérience**: Immersive iconography, warm tones, fluid curves.
    - **Consommation & Quotidien**: Clear pictograms, bold colors, sharp forms.
    - **Mobilité & Habitat**: Straight lines, functional pictograms, technical hues.
    - **Événement & Communauté**: Dynamic elements, festive yellow.
- **Overall Theme**: Uniform purple radial gradient (`radial-gradient(circle at center, #492884, #1C1636)`) across main application pages for visual consistency.
- **Typography**: Inter and Manrope font families.
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints.
- **Theme Variants**: Dark mode support.
- **Component Variants**: Class Variance Authority (CVA) for styling variations.

## UI/UX Decisions
- Incorporates an extensive Super Admin menu for navigation across all 191 pages, organized by development phase (MVP/Extension/Optimization) and Lot, with visual status indicators.
- Consistent premium Club O branding with animated logos.
- Dynamic content based on user interaction.
- Detailed error and maintenance screens with real-time updates and haptic feedback.
- All pages are optimized for mobile-first responsiveness.
- Club O logo standardized to `w-24 h-24 object-contain scale-150` across all relevant pages.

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