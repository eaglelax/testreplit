import { useState, useRef } from "react";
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
  icon: React.ElementType;
  status: 'created' | 'placeholder' | 'coming-soon';
  category: string;
}

const SuperAdminMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [position, setPosition] = useState({ x: 16, y: 16 });
  const dragControls = useDragControls();
  const constraintsRef = useRef(null);

  // Liste des pages de l'application Club O
  const pages: Page[] = [
    // LOT 1 - Fondations & Infrastructure
    {
      path: "/",
      name: "SplashScreen",
      description: "Animation Tennis Ball Genesis (10s)",
      icon: PlayIcon,
      status: 'created',
      category: "Fondations"
    },
    {
      path: "/maintenance",
      name: "MaintenanceScreen",
      description: "Page maintenance/mise à jour",
      icon: CogIcon,
      status: 'placeholder',
      category: "Fondations"
    },
    {
      path: "/error",
      name: "ErrorBoundaryScreen",
      description: "Gestion erreurs critiques",
      icon: ExclamationTriangleIcon,
      status: 'placeholder',
      category: "Fondations"
    },
    {
      path: "/consent",
      name: "ConsentScreen",
      description: "Consentement RGPD/cookies",
      icon: ShieldCheckIcon,
      status: 'placeholder',
      category: "Fondations"
    },
    {
      path: "/permissions",
      name: "PermissionsScreen",
      description: "Permissions système",
      icon: HandRaisedIcon,
      status: 'placeholder',
      category: "Fondations"
    },
    {
      path: "/errors/network",
      name: "NetworkErrorScreen",
      description: "Erreur réseau avec retry",
      icon: WifiIcon,
      status: 'placeholder',
      category: "Fondations"
    },
    {
      path: "/errors/payment",
      name: "PaymentErrorScreen",
      description: "Échec paiement avec alternatives",
      icon: CreditCardIcon,
      status: 'placeholder',
      category: "Fondations"
    },

    // LOT 2 - Onboarding
    {
      path: "/welcome",
      name: "WelcomeScreen",
      description: "Page d'accueil première visite",
      icon: HandRaisedIcon,
      status: 'placeholder',
      category: "Onboarding"
    },
    {
      path: "/home",
      name: "HomeScreen",
      description: "Accueil avec message de bienvenue",
      icon: HomeIcon,
      status: 'created',
      category: "Navigation"
    }
  ];

  const categories = Array.from(new Set(pages.map(page => page.category)));

  const navigateTo = (path: string) => {
    setLocation(path);
    setIsOpen(false);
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
      {/* Zone de contraintes pour le drag */}
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-40" />
      
      {/* Bouton flottant SUPER ADMIN déplaçable */}
      <motion.button
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        dragMomentum={false}
        initial={{ x: position.x, y: position.y }}
        onDragEnd={(event, info) => {
          setPosition({ x: info.offset.x, y: info.offset.y });
        }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed z-50 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-colors cursor-move pointer-events-auto"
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

      {/* Menu déroulant */}
      <AnimatePresence>
        {isOpen && (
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

            {/* Navigation par catégories */}
            <div className="p-2 space-y-3">
              {categories.map(category => (
                <div key={category}>
                  <h3 className="text-xs font-semibold text-gray-300 mb-2 border-b border-gray-700 pb-1">
                    {category}
                  </h3>
                  <div className="space-y-1">
                    {pages
                      .filter(page => page.category === category)
                      .map((page, index) => {
                        const IconComponent = page.icon;
                        return (
                          <motion.button
                            key={page.path}
                            onClick={() => navigateTo(page.path)}
                            className="w-full text-left p-2 rounded bg-gray-800 hover:bg-gray-700 transition-colors group"
                            whileHover={{ x: 2 }}
                            data-testid={`admin-nav-${page.path.replace(/\//g, '-')}`}
                          >
                            <div className="flex items-start gap-2">
                              <div className="flex-shrink-0 mt-0.5">
                                <IconComponent className="w-3 h-3 text-gray-400 group-hover:text-white" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1">
                                  <span className={`text-xs ${getStatusColor(page.status)}`}>
                                    {getStatusBadge(page.status)}
                                  </span>
                                  <span className="font-medium text-xs truncate group-hover:text-white">
                                    {page.name.replace('Screen', '')}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-400 mt-1 group-hover:text-gray-300 truncate">
                                  {page.description.substring(0, 25)}...
                                </p>
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer avec infos */}
            <div className="p-2 bg-gray-800 border-t border-gray-700 mt-auto">
              <div className="text-xs text-gray-400">
                <div className="mb-1">
                  <strong className="text-white text-xs">Club O Dev</strong>
                </div>
                <div className="text-xs">Phase 1 - MVP</div>
                <div className="text-xs">{pages.filter(p => p.status === 'created').length}/{pages.length} pages</div>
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
        {isOpen && (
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