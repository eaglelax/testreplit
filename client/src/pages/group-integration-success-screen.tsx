import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  UsersIcon, 
  CurrencyDollarIcon,
  SparklesIcon,
  BoltIcon,
  CheckIcon,
  StarIcon,
  EnvelopeOpenIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  UserIcon,
  HeartIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png";

// Composant Confetti animé
const ConfettiParticle = ({ delay, color, startX }: { delay: number; color: string; startX: number }) => (
  <motion.div
    className="absolute w-3 h-3 rounded-sm"
    style={{
      backgroundColor: color,
      left: `${startX}%`,
      top: '-20px'
    }}
    initial={{ 
      y: -20, 
      x: 0, 
      rotate: 0,
      opacity: 1,
      scale: 1
    }}
    animate={{ 
      y: window.innerHeight + 100,
      x: (Math.random() - 0.5) * 300,
      rotate: 720 + Math.random() * 360,
      opacity: [1, 1, 0.8, 0],
      scale: [1, 1.2, 0.8, 0.5]
    }}
    transition={{
      duration: Math.random() * 4 + 3,
      delay: delay,
      ease: "easeOut"
    }}
  />
);

const GroupIntegrationSuccessScreen = () => {
  const [, setLocation] = useLocation();
  const [showMessage, setShowMessage] = useState(false);
  
  // Gestion des étapes via les paramètres d'URL
  const [currentStep, setCurrentStep] = useState(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const step = urlParams.get('step');
    console.log('🔧 PAGE 24 - URL initial:', window.location.search, 'Step détecté:', step);
    return step ? parseInt(step, 10) : 1;
  });

  // Écouter les changements d'URL pour la navigation par étapes
  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const step = urlParams.get('step');
      console.log('🔧 PAGE 24 - PopState URL:', window.location.search, 'Step:', step);
      setCurrentStep(step ? parseInt(step, 10) : 1);
    };

    // Vérifier immédiatement au chargement
    const urlParams = new URLSearchParams(window.location.search);
    const step = urlParams.get('step');
    if (step) {
      const newStep = parseInt(step, 10);
      console.log('🔧 PAGE 24 - Mise à jour étape:', newStep);
      setCurrentStep(newStep);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleChooseSubscription = () => {
    setLocation("/subscriptions/plans");
  };

  const handleNext = () => {
    setLocation("/subscriptions/plans");
  };

  const handleReadMessage = () => {
    setShowMessage(!showMessage);
  };

  // Fonction pour déterminer le contenu affiché selon l'étape
  const getStepContent = () => {
    switch(currentStep) {
      case 1:
        return {
          title: "Animation succès",
          showAnimation: true,
          showConfetti: true,
          showStatus: true,
          showMessage: true,
          showBenefits: false,
          showSubscriptionButton: false
        };
      case 2:
        return {
          title: "Avantages groupe",
          showAnimation: false,
          showConfetti: false,
          showStatus: true,
          showMessage: false,
          showBenefits: true,
          showSubscriptionButton: false
        };
      case 3:
        return {
          title: "Transition abonnement",
          showAnimation: false,
          showConfetti: false,
          showStatus: true,
          showMessage: false,
          showBenefits: true,
          showSubscriptionButton: true
        };
      default:
        return {
          title: "Animation succès",
          showAnimation: true,
          showConfetti: true,
          showStatus: true,
          showMessage: true,
          showBenefits: false,
          showSubscriptionButton: false
        };
    }
  };

  const stepContent = getStepContent();
  
  // Debug des étapes
  console.log('🔧 PAGE 24 - Étape actuelle:', currentStep, 'Configuration:', stepContent);

  // Configuration des particules de confetti avec plus d'éléments festifs
  const confettiParticles = Array.from({ length: 80 }, (_, i) => i);
  const confettiColors = ['#492884', '#EC681F', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#F97316'];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animation de confetti festive améliorée */}
      {stepContent.showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-30">
          {confettiParticles.map((particle) => {
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            
            return (
              <ConfettiParticle
                key={`confetti-${particle}`}
                delay={Math.random() * 3}
                color={color}
                startX={Math.random() * 100}
              />
            );
          })}
          
          {/* Particules d'étoiles spéciales */}
          {Array.from({ length: 15 }, (_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-30px'
              }}
              initial={{ 
                y: -30, 
                scale: 0,
                rotate: 0,
                opacity: 1
              }}
              animate={{ 
                y: window.innerHeight + 50,
                scale: [0, 1.5, 1, 0.5, 0],
                rotate: 1440,
                opacity: [0, 1, 1, 0.5, 0]
              }}
              transition={{
                duration: Math.random() * 5 + 4,
                delay: Math.random() * 2.5,
                ease: "easeOut"
              }}
            >
              <StarIcon className="w-4 h-4 text-yellow-400" strokeWidth={2} />
            </motion.div>
          ))}
          
          {/* Particules de coeurs flottants */}
          {Array.from({ length: 12 }, (_, i) => (
            <motion.div
              key={`heart-${i}`}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px'
              }}
              initial={{ 
                y: -20, 
                scale: 0,
                rotate: 0,
                opacity: 1
              }}
              animate={{ 
                y: window.innerHeight + 30,
                scale: [0, 1.2, 1, 0.6, 0],
                rotate: Math.random() * 720,
                opacity: [0, 1, 0.8, 0.3, 0]
              }}
              transition={{
                duration: Math.random() * 4 + 3.5,
                delay: Math.random() * 1.5,
                ease: "easeOut"
              }}
            >
              <HeartIcon className="w-4 h-4 text-red-400" strokeWidth={2} />
            </motion.div>
          ))}
        </div>
      )}

      <div className="w-full max-w-md mx-auto relative z-10">
        {/* Indicateur d'étape */}
        <div className="text-center mb-6 bg-white rounded-2xl p-4 shadow-md">
          <h2 className="font-manrope font-bold text-xl text-gray-900 mb-2">
            {stepContent.title}
          </h2>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`w-3 h-3 rounded-full transition-colors ${
                  step === currentStep
                    ? 'bg-club-o-orange'
                    : step < currentStep
                    ? 'bg-club-o-purple'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">Étape {currentStep} sur 3</p>
        </div>

        {/* Success Animation Container */}
        {stepContent.showAnimation && (
          <div className="relative text-center mb-8">
            {/* Group Avatar */}
            <motion.div 
              className="mb-4"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <StarIcon className="w-8 h-8 text-white" strokeWidth={1.5} />
              </motion.div>
              <div className="mt-2">
                <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                  Groupe DIAMANT
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* Statut et confirmation */}
        {stepContent.showStatus && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <UserIcon className="w-5 h-5 text-club-o-purple" />
                <span className="text-sm font-medium text-club-o-purple bg-purple-50 px-3 py-1 rounded-full">
                  Profil Particulier
                </span>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center justify-center space-x-2">
                  <CheckIcon className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">Confirmation groupe</span>
                </div>
                <p className="text-center text-green-700 text-sm mt-1">
                  Adhésion communauté DIAMANT confirmée
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Message de bienvenue expandable */}
        {stepContent.showMessage && (
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1, ease: "easeOut" }}
          >
            <button
              onClick={handleReadMessage}
              className="w-full bg-gradient-to-r from-yellow-50 to-orange-50 border border-orange-200 rounded-lg p-4 hover:shadow-md transition-all duration-200"
              data-testid="read-message-button"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <EnvelopeOpenIcon className="w-6 h-6 text-orange-600" />
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900">Message de bienvenue du groupe</h3>
                    <p className="text-sm text-gray-600">Lire le message de l'administrateur</p>
                  </div>
                </div>
                {showMessage ? (
                  <ChevronUpIcon className="w-5 h-5 text-orange-600" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5 text-orange-600" />
                )}
              </div>
            </button>
            
            {showMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-3 bg-white border border-orange-200 rounded-lg p-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">AD</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Administrateur DIAMANT</p>
                      <p className="text-xs text-gray-500">Il y a 2 minutes</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>Félicitations et bienvenue !</strong>
                      <br /><br />
                      Vous venez de rejoindre le groupe DIAMANT, notre communauté la plus exclusive. En tant que membre particulier, vous bénéficiez désormais de :
                      <br /><br />
                      • Remises collectives jusqu'à 60%
                      • Accès prioritaire aux nouvelles offres
                      • Support client dédié 24/7
                      • IA Premium pour vos recommandations
                      <br /><br />
                      Votre prochaine étape : choisir votre formule d'abonnement pour activer tous vos avantages.
                      <br /><br />
                      Encore bienvenue dans la famille Club O !
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Benefits Cards */}
        {stepContent.showBenefits && (
          <div className="space-y-4 mb-8">
            {[
              {
                icon: CurrencyDollarIcon,
                iconBg: 'bg-green-100',
                iconColor: 'text-green-600',
                title: 'Économies Collectives',
                description: "Jusqu'à 60% de remise sur vos achats groupés",
                badge: '-60%',
                badgeColor: 'text-club-o-orange',
                delay: 1.4
              },
              {
                icon: UsersIcon,
                iconBg: 'bg-yellow-100',
                iconColor: 'text-yellow-600',
                title: 'Adhésion Communauté',
                description: 'Membre actif du groupe DIAMANT',
                badge: null,
                badgeColor: 'text-yellow-600',
                delay: 1.6
              },
              {
                icon: SparklesIcon,
                iconBg: 'bg-purple-100',
                iconColor: 'text-purple-600',
                title: 'IA Premium',
                description: 'Recommandations personnalisées avancées',
                badge: null,
                delay: 1.8
              },
              {
                icon: BoltIcon,
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
                title: 'Accès Prioritaire',
                description: 'Nouvelles offres en avant-première',
                badge: null,
                delay: 2
              }
            ].map((benefit, index) => (
              <motion.div 
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: benefit.delay, ease: "easeOut" }}
                data-testid={`benefit-card-${index}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${benefit.iconBg} rounded-xl flex items-center justify-center`}>
                    <benefit.icon className={`w-5 h-5 ${benefit.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                  {benefit.badge ? (
                    <div className={`font-bold text-lg ${benefit.badgeColor}`}>
                      {benefit.badge}
                    </div>
                  ) : (
                    <div className="w-6 h-6 bg-club-o-purple rounded-full flex items-center justify-center">
                      <CheckIcon className="w-3 h-3 text-white" strokeWidth={2} />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Button - Souscription abonnement */}
        {stepContent.showSubscriptionButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.2, ease: "easeOut" }}
          >
            <motion.button 
              onClick={handleChooseSubscription}
              className="w-full bg-club-o-purple text-white font-medium py-4 px-6 rounded-2xl hover:bg-club-o-orange transition-all duration-200 shadow-lg"
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
              data-testid="choose-subscription-button"
            >
              → Souscription abonnement
            </motion.button>
            
            <p className="text-center text-sm text-gray-500 mt-2">
              Activez vos avantages groupe DIAMANT
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default GroupIntegrationSuccessScreen;