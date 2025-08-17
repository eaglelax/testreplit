import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  UsersIcon, 
  CurrencyDollarIcon,
  SparklesIcon,
  BoltIcon,
  CheckIcon,
  StarIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 16_1755430926169.png";

const GroupIntegrationSuccessScreen = () => {
  const [, setLocation] = useLocation();
  const [showConfetti, setShowConfetti] = useState(false);
  const [countdown, setCountdown] = useState(3);

  // Animation de confetti
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Countdown pour auto-transition
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Auto transition après countdown
      setLocation("/subscriptions/plans");
    }
  }, [countdown, setLocation]);

  const handleChooseSubscription = () => {
    setLocation("/subscriptions/plans");
  };

  const handleSkip = () => {
    setLocation("/subscriptions/plans");
  };

  // Configuration des particules de confetti
  const confettiParticles = Array.from({ length: 50 }, (_, i) => i);
  const confettiColors = ['#492884', '#EC681F', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animation de confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-30">
          {confettiParticles.map((particle) => (
            <motion.div
              key={particle}
              className="absolute w-2 h-2 rounded-sm"
              style={{
                backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                left: `${Math.random() * 100}%`,
                top: '-10px'
              }}
              initial={{ 
                y: -10, 
                x: 0, 
                rotate: 0,
                opacity: 1 
              }}
              animate={{ 
                y: window.innerHeight + 100,
                x: (Math.random() - 0.5) * 200,
                rotate: 720,
                opacity: 0 
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                delay: Math.random() * 2,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      <div className="w-full max-w-md mx-auto relative z-10">
        {/* Logo Club O */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2">
            <img 
              src={clubOLogoUrl} 
              alt="Logo Club O" 
              className="w-10 h-10 object-contain"
            />
            <span className="font-manrope font-bold text-xl text-club-o-purple">leclub</span>
          </div>
        </motion.div>

        {/* Success Animation Container */}
        <div className="relative text-center mb-8">
          {/* Success Icon */}
          <motion.div 
            className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-lg border-4 border-club-o-purple mb-6 relative"
            initial={{ scale: 0, rotate: 0, opacity: 0 }}
            animate={{ scale: 1, rotate: 360, opacity: 1 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.68, -0.55, 0.265, 1.55],
              delay: 0.2 
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(73, 40, 132, 0.3)',
                  '0 0 30px rgba(236, 104, 31, 0.4)',
                  '0 0 20px rgba(73, 40, 132, 0.3)'
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <UsersIcon className="w-12 h-12 text-club-o-purple" strokeWidth={1.5} />
          </motion.div>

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
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <StarIcon className="w-8 h-8 text-white" strokeWidth={1.5} />
            </motion.div>
            <div className="mt-2">
              <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                Groupe DIAMANT
              </span>
            </div>
          </motion.div>

          {/* Celebration Text */}
          <motion.div 
            className="space-y-2 mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-manrope font-bold text-2xl text-gray-900">
              Bienvenue dans le groupe !
            </h1>
            <p className="text-gray-600 text-base">
              Vous faites maintenant partie du groupe DIAMANT. Profitez d'avantages exclusifs et d'économies maximales.
            </p>
          </motion.div>
        </div>

        {/* Benefits Cards */}
        <div className="space-y-4 mb-8">
          {[
            {
              icon: CurrencyDollarIcon,
              iconBg: 'bg-green-100',
              iconColor: 'text-green-600',
              title: 'Économies Collectives',
              description: "Jusqu'à 60% de remise sur vos achats",
              badge: '-60%',
              badgeColor: 'text-club-o-orange',
              delay: 1.2
            },
            {
              icon: SparklesIcon,
              iconBg: 'bg-purple-100',
              iconColor: 'text-purple-600',
              title: 'IA Premium',
              description: 'Recommandations personnalisées avancées',
              badge: null,
              delay: 1.4
            },
            {
              icon: BoltIcon,
              iconBg: 'bg-blue-100',
              iconColor: 'text-blue-600',
              title: 'Accès Prioritaire',
              description: 'Nouvelles offres en avant-première',
              badge: null,
              delay: 1.6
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

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2, ease: "easeOut" }}
        >
          <motion.button 
            onClick={handleChooseSubscription}
            className="w-full bg-club-o-purple text-white font-medium py-4 px-6 rounded-2xl hover:bg-club-o-orange transition-all duration-200"
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)'
            }}
            whileTap={{ scale: 0.98 }}
            data-testid="choose-subscription-button"
          >
            Choisir mon abonnement
          </motion.button>
        </motion.div>

        {/* Progress Ring */}
        <motion.div 
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 3, ease: "easeOut" }}
        >
          <div className="inline-flex items-center justify-center">
            <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" stroke="#E5E7EB" strokeWidth="6" fill="none"/>
              <motion.circle 
                cx="50" 
                cy="50" 
                r="45" 
                stroke="#EC681F" 
                strokeWidth="6" 
                fill="none" 
                strokeDasharray="283" 
                strokeLinecap="round"
                initial={{ strokeDashoffset: 283 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 3, delay: 3, ease: "linear" }}
              />
            </svg>
            <span className="ml-2 text-sm text-gray-500">
              Transition automatique dans {countdown}s
            </span>
          </div>
        </motion.div>

        {/* Skip Button */}
        <motion.div 
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 3.5 }}
        >
          <button 
            onClick={handleSkip}
            className="text-gray-500 text-sm hover:text-club-o-purple transition-colors"
            data-testid="skip-button"
          >
            Passer cette étape
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default GroupIntegrationSuccessScreen;