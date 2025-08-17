import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircleIcon,
  CheckIcon,
  UserGroupIcon,
  Squares2X2Icon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";

const SubscriptionActiveScreen = () => {
  const [, setLocation] = useLocation();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Déclencher les confettis après le montage du composant
    const timer = setTimeout(() => {
      setShowConfetti(true);
      createConfetti();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const createConfetti = () => {
    const colors = ['#492884', '#EC681F', '#FFFFFF'];
    const container = document.getElementById('confetti-container');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'absolute w-2 h-2 rounded-full pointer-events-none';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
      confetti.style.animationDelay = Math.random() * 2 + 's';
      confetti.style.animation = 'confettiFall linear infinite';
      
      container.appendChild(confetti);
      
      // Nettoyer après l'animation
      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  };

  const handleCreateSubAccounts = () => {
    setLocation("/team-management");
  };

  const handleExploreServices = () => {
    setLocation("/home");
  };

  const benefits = [
    "Création de sous-comptes illimitée",
    "IA avancée et recommandations", 
    "Support prioritaire 24/7",
    "Analytics et rapports détaillés"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Conteneur des confettis */}
      <div id="confetti-container" className="fixed inset-0 pointer-events-none z-10"></div>
      
      {/* Contenu principal */}
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div 
          className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 md:p-8 lg:p-9"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Icône de succès avec effet orbital */}
          <div className="text-center mb-8">
            <motion.div 
              className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 lg:w-30 lg:h-30 bg-club-o-purple rounded-full relative"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200 }}
            >
              {/* Effet orbital */}
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-transparent"
                style={{
                  background: 'conic-gradient(from 0deg, #492884, #EC681F, #492884)',
                  padding: '2px',
                  margin: '-2px'
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full bg-white rounded-full"></div>
              </motion.div>
              
              <CheckCircleIcon className="w-10 h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 text-white relative z-10" />
            </motion.div>
          </div>
          
          {/* Informations du plan */}
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <h1 className="font-manrope font-bold text-2xl text-gray-900">Abonnement activé !</h1>
              <motion.span 
                className="px-3 py-1 rounded-full text-xs font-inter font-medium text-white bg-club-o-purple"
                animate={{ boxShadow: ['0 0 0 0 rgba(73, 40, 132, 0.7)', '0 0 0 8px rgba(73, 40, 132, 0)', '0 0 0 0 rgba(73, 40, 132, 0.7)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                PRO
              </motion.span>
            </div>
            
            <div className="space-y-2 mb-6">
              <div className="font-inter font-semibold text-lg text-club-o-purple">Plan Professionnel</div>
              <div className="font-inter text-2xl font-bold text-gray-900">
                35 000 FCFA<span className="text-base font-normal text-gray-500">/mois</span>
              </div>
              <div className="font-inter text-sm text-gray-500">Prochaine facturation : 15 janvier 2024 (Wave)</div>
            </div>
          </motion.div>
          
          {/* Bénéfices débloqués */}
          <div className="mb-8">
            <h3 className="font-manrope font-semibold text-lg text-gray-900 mb-4">Bénéfices débloqués</h3>
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
                >
                  <motion.div 
                    className="flex-shrink-0 w-5 h-5 bg-club-o-purple rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.2 }}
                  >
                    <CheckIcon className="w-3 h-3 text-white" strokeWidth={3} />
                  </motion.div>
                  <span className="font-inter text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Actions */}
          <div className="space-y-4">
            <motion.button 
              onClick={handleCreateSubAccounts}
              className="w-full py-4 px-6 bg-club-o-purple text-white rounded-xl font-inter font-semibold transition-all duration-150 hover:scale-105 hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              whileHover={{ y: -2 }}
              data-testid="create-subaccounts-button"
            >
              <div className="flex items-center justify-center gap-2">
                <UserGroupIcon className="w-5 h-5" />
                <span>Créer mes sous-comptes</span>
              </div>
            </motion.button>
            
            <motion.button 
              onClick={handleExploreServices}
              className="w-full py-4 px-6 rounded-xl font-inter font-semibold border-2 border-club-o-purple text-gray-700 hover:bg-gray-50 transition-all duration-150 hover:scale-105"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              data-testid="explore-services-button"
            >
              <div className="flex items-center justify-center gap-2">
                <Squares2X2Icon className="w-5 h-5" />
                <span>Explorer les services</span>
              </div>
            </motion.button>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.8 }}
            >
              <button 
                className="font-inter text-sm text-gray-500 underline hover:no-underline"
                data-testid="configure-preferences-button"
              >
                Configurer mes préférences
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>


    </div>
  );
};

export default SubscriptionActiveScreen;