# Overview

Club O is a premium services application providing a unified platform for accessing various lifestyle services across 10 service families. The application is structured into three development phases, encompassing 191 screens with precise chronology. Key capabilities include family account management (up to 14 sub-accounts), professional team management, and integrated payment solutions via Mobile Money and Visa cards. The project's ambition is to offer a comprehensive, integrated solution for diverse lifestyle needs, targeting significant market potential in the premium services sector.

# User Preferences

Preferred communication style: Simple, everyday language.
Development approach: Create pages only when user provides specific code and instructions - no preemptive development.
Mobile optimization: Always prioritize mobile-first responsive design for all pages and future development.
Image optimization: All images must be optimized with responsive variants (mobile 414x896, tablet 768x1024, desktop 1920x1080) with progressive quality (75%, 80%, 85%) and metadata stripped for fastest loading times.
SuperAdmin Menu: Always update the floating menu (SuperAdminMenu.tsx) systematically after each page reload/update to reflect current page statuses and progress.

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
- **Design System**: Official Club O brand system with Pantone color codes for service families. A uniform purple radial gradient (`radial-gradient(circle at center, #492884, #1C1636)`) is applied across main application pages, authentication, onboarding, error, and maintenance screens for visual consistency.
- **Service Family Colors**: Each service family (Restauration, Hébergement, Supermarché & Marché, Bien-être & Beauté, By Night, Construction / Matériaux, Automobile, Électroménager, Vêtements / Mode, Événementiel) uses official Pantone colors with specific graphic styles based on thematic groups (Lifestyle & Expérience, Consommation & Quotidien, Mobilité & Habitat, Événement & Communauté).
- **Typography**: Inter and Manrope font families.
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints.
- **Theme Variants**: Dark mode support.
- **Component Variants**: Class Variance Authority (CVA) for styling variations.
- **UI/UX Decisions**: The system incorporates an extensive Super Admin menu for navigation across 191 pages, organized by development phase (MVP/Extension/Optimization) and Lot, with visual status indicators. The design emphasizes consistent premium Club O branding, animated logos, dynamic content based on user interaction, and detailed error/maintenance screens with real-time updates. All pages are optimized for mobile-first responsiveness. The Club O logo uses standardized dimensions (w-24 h-24 object-contain scale-150).

## Feature Specifications
- **Application Structure**: 191 screens organized into 3 development phases (MVP Core: 88 screens, Extension Services: 50 screens, Optimisation & Expansion: 53 screens), structured into 21 lots over 24 weeks.
- **Account Management**: Supports up to 4 sub-accounts for individuals and 10 collaborators for professionals.
- **Payment Methods**: Mobile Money and Visa cards only.
- **Subscription Tiers**: Individual plans at 5k, 10k, 20k FCFA (with free trial); Professional plans at 25k, 50k, 100k FCFA (requiring admin validation).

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