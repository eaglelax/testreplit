import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface ConsentCategory {
  id: string;
  name: string;
  description: string;
  required?: boolean;
  premium?: boolean;
  features: string[];
  enabled: boolean;
  color: 'green' | 'purple' | 'orange' | 'violet';
}

const ConsentScreen = () => {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [categories, setCategories] = useState<ConsentCategory[]>([
    {
      id: 'essential',
      name: 'Fonctionnalités Essentielles',
      description: 'Nécessaire au fonctionnement de l\'application : authentification, sécurité, paiements',
      required: true,
      features: [],
      enabled: true,
      color: 'green'
    },
    {
      id: 'analytics',
      name: 'Analytics & Performance',
      description: 'Amélioration de l\'expérience utilisateur et optimisation des performances',
      features: ['Temps de chargement et crashes', 'Utilisation des fonctionnalités'],
      enabled: true,
      color: 'purple'
    },
    {
      id: 'marketing',
      name: 'Marketing & Personnalisation',
      description: 'Offres personnalisées et communications marketing adaptées',
      features: ['Recommandations produits', 'Promotions ciblées'],
      enabled: false,
      color: 'orange'
    },
    {
      id: 'ai',
      name: 'Intelligence Artificielle',
      description: 'Assistant IA pour recommandations intelligentes et prédictions d\'économies',
      premium: true,
      features: ['Analyse comportementale', 'Optimisation automatique'],
      enabled: true,
      color: 'violet'
    }
  ]);

  const toggleCategory = (categoryId: string) => {
    setCategories(prev => prev.map(cat => 
      cat.id === categoryId && !cat.required 
        ? { ...cat, enabled: !cat.enabled }
        : cat
    ));
  };

  const handleAccept = async () => {
    setSaving(true);
    
    // Simulate saving
    setTimeout(() => {
      setSaved(true);
      setSaving(false);
      
      setTimeout(() => {
        setSaved(false);
      }, 2000);
    }, 1500);
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case 'green': return 'text-green-600';
      case 'purple': return 'text-club-o-purple';
      case 'orange': return 'text-club-o-orange';
      case 'violet': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getBgColor = (color: string) => {
    switch (color) {
      case 'green': return 'bg-green-50';
      case 'purple': return 'bg-purple-50';
      case 'orange': return 'bg-orange-50';
      case 'violet': return 'bg-purple-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div 
      className="min-h-screen pb-40 sm:pb-32" 
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
      data-testid="consent-container"
    >
      {/* Header */}
      <motion.div 
        className="px-4 sm:px-5 pt-8 sm:pt-12 pb-4 sm:pb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="flex items-center justify-center mb-3 sm:mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.4 }}
        >
          <div 
            className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full"
            style={{ background: "rgba(73, 40, 132, 0.1)" }}
          >
            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-club-o-purple" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.814 3.876 10.723 9.288 12.179a.75.75 0 00.924 0C18.874 20.473 22.75 15.564 22.75 9.75a12.74 12.74 0 00-.635-4.235.75.75 0 00-.722-.516 11.209 11.209 0 01-7.877-3.08zM15.75 9.75a3 3 0 11-6 0 3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
        </motion.div>
        
        <motion.h1 
          className="font-manrope text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-3 sm:mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          data-testid="consent-title"
        >
          Gestion des Données
        </motion.h1>
        
        <motion.p 
          className="text-gray-300 text-center text-base sm:text-lg leading-6 sm:leading-7 max-w-md sm:max-w-lg mx-auto px-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          data-testid="consent-subtitle"
        >
          Contrôlez vos préférences de confidentialité et personnalisez votre expérience Club O
        </motion.p>
      </motion.div>

      {/* Scroll Container */}
      <motion.div 
        className="px-4 sm:px-5 space-y-3 sm:space-y-4 pb-8 sm:pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
            data-testid={`consent-category-${category.id}`}
          >
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="flex items-start space-x-2 sm:space-x-3 flex-1 pr-2">
                <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full ${getBgColor(category.color)} flex-shrink-0`}>
                  {category.id === 'essential' && (
                    <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${getIconColor(category.color)}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                  )}
                  {category.id === 'analytics' && (
                    <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${getIconColor(category.color)}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                  )}
                  {category.id === 'marketing' && (
                    <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${getIconColor(category.color)}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5v-5zM10.757 11.757L16 6.5A2.5 2.5 0 1012 2l-2.757 5.757a2 2 0 000 2.828L12 13.414l-2.757 2.757a2 2 0 000 2.828L12 21.414l2.757-2.757a2 2 0 000-2.828L12 13.414l2.757-2.757z"></path>
                    </svg>
                  )}
                  {category.id === 'ai' && (
                    <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${getIconColor(category.color)}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                    </svg>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start flex-wrap gap-1 mb-1">
                    <h3 className="font-semibold text-gray-900 text-base sm:text-lg leading-tight">{category.name}</h3>
                    {category.required && (
                      <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full whitespace-nowrap">Requis</span>
                    )}
                    {category.premium && (
                      <span 
                        className="px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-medium rounded-full whitespace-nowrap"
                        style={{ 
                          background: "rgba(236, 104, 31, 0.1)", 
                          color: "var(--club-o-orange)" 
                        }}
                      >
                        Premium
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">{category.description}</p>
                  
                  {category.features.length > 0 && (
                    <div className="space-y-2 sm:space-y-3">
                      {category.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-500">
                          <svg className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0 ${getIconColor(category.color)}`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                          </svg>
                          <span className="leading-relaxed">{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Toggle Switch */}
              <motion.div
                className={`relative w-11 h-6 sm:w-13 sm:h-7 rounded-full cursor-pointer transition-all duration-150 flex-shrink-0 ${
                  category.enabled ? 'bg-club-o-purple' : 'bg-gray-300'
                } ${category.required ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => !category.required && toggleCategory(category.id)}
                whileTap={{ scale: 0.95 }}
                data-testid={`toggle-${category.id}`}
              >
                <motion.div
                  className="absolute top-0.5 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-md"
                  animate={{
                    x: category.enabled ? 20 : 2
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Info Card */}
        <motion.div 
          className="bg-blue-50 border border-blue-200 rounded-2xl p-3 sm:p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          data-testid="info-card"
        >
          <div className="flex items-start space-x-2 sm:space-x-3">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
            </svg>
            <div className="min-w-0">
              <p className="text-blue-800 text-sm sm:text-base font-medium mb-2">Vos données restent sécurisées</p>
              <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
                Vos préférences peuvent être modifiées à tout moment depuis les paramètres. Nous respectons le RGPD et vos droits numériques.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Sticky Footer */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 px-4 sm:px-5 pb-6 sm:pb-8 pt-6"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(28, 22, 54, 0.9) 95%)"
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="space-y-2 sm:space-y-3">
          <motion.button 
            className="w-full h-11 sm:h-12 bg-club-o-purple hover:bg-club-o-orange text-white font-semibold rounded-xl text-sm sm:text-base transition-all duration-150 flex items-center justify-center"
            onClick={handleAccept}
            disabled={saving || saved}
            whileHover={{ scale: saving || saved ? 1 : 1.02 }}
            whileTap={{ scale: saving || saved ? 1 : 0.98 }}
            data-testid="accept-button"
          >
            {saving ? (
              <motion.svg 
                className="w-5 h-5"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, ease: "linear", repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </motion.svg>
            ) : saved ? (
              "Préférences sauvegardées ✓"
            ) : (
              "Confirmer mes préférences"
            )}
          </motion.button>
          
          <motion.button 
            className="w-full h-11 sm:h-12 bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white font-semibold rounded-xl text-sm sm:text-base transition-all duration-150"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="customize-button"
          >
            Tout personnaliser
          </motion.button>
          
          <motion.p 
            className="text-center text-sm text-gray-400 leading-relaxed px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            data-testid="legal-text"
          >
            En continuant, vous acceptez nos{' '}
            <a href="#" className="text-blue-400 underline">Conditions d'utilisation</a> et{' '}
            <a href="#" className="text-blue-400 underline">Politique de confidentialité</a>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default ConsentScreen;