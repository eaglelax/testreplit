// PAGE 22 - ProfileSetupSuccessScreen (/profile/setup-success)
import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckIcon,
  UserIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const ProfileSetupSuccessScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [progress, setProgress] = useState(0);
  const [showSkipButton, setShowSkipButton] = useState(false);

  // Auto redirection après 5 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation('/groups/join');
    }, 5000);

    // Montrer le bouton "Passer" après 2 secondes
    const skipTimer = setTimeout(() => {
      setShowSkipButton(true);
    }, 2000);

    // Animation de progression
    const progressTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 60);
    }, 1600);

    return () => {
      clearTimeout(timer);
      clearTimeout(skipTimer);
      clearTimeout(progressTimer);
    };
  }, [setLocation]);

  const handleSkip = () => {
    setLocation('/groups/join');
  };

  // Particules orbitales
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    color: i % 2 === 0 ? 'orange' : 'purple',
    delay: i * 0.3,
    duration: 6 + Math.random() * 4
  }));

  return (
    <div className="min-h-screen relative bg-white overflow-hidden">
      {/* Particules d'arrière-plan */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className={`absolute w-1 h-1 rounded-full ${
              particle.color === 'orange' 
                ? 'bg-orange-500 shadow-orange-400' 
                : 'bg-purple-600 shadow-purple-400'
            }`}
            style={{
              left: '50%',
              top: '50%',
              boxShadow: `0 0 8px ${particle.color === 'orange' ? 'rgba(236, 104, 31, 0.4)' : 'rgba(73, 40, 132, 0.4)'}`
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1, 1, 0],
              rotate: 360,
              x: [0, 200 * Math.cos((particle.id * 30) * Math.PI / 180)],
              y: [0, 200 * Math.sin((particle.id * 30) * Math.PI / 180)]
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Contenu principal */}
      <motion.div 
        className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Cercle de succès avec checkmark */}
        <motion.div 
          className="relative mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <div className="relative w-30 h-30 bg-white rounded-full border-3 border-purple-600 flex items-center justify-center shadow-lg">
            {/* Bordure orbitale */}
            <motion.div
              className="absolute -inset-1.5 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #EC681F, #492884, #EC681F)'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 0.8 }}
            >
              <motion.div
                className="w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1.2 }}
              />
            </motion.div>
            
            {/* Checkmark */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <CheckIcon className="w-12 h-12 text-purple-600" strokeWidth={2} />
            </motion.div>
          </div>
        </motion.div>

        {/* Avatar utilisateur */}
        <motion.div 
          className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-orange-500 flex items-center justify-center mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <UserIcon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Texte de bienvenue */}
        <div className="text-center mb-10">
          <motion.h1 
            className="text-3xl font-bold text-gray-900 mb-2 font-manrope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            Alex Kouame
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Votre profil a été créé avec succès ! Bienvenue dans le Club O.
          </motion.p>
        </div>

        {/* Barre de progression */}
        <motion.div 
          className="w-60 max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-purple-600 to-orange-500 relative"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            >
              {/* Point lumineux à la fin */}
              <motion.div
                className="absolute right-0 top-0 w-2 h-full bg-orange-500 rounded-full"
                style={{
                  boxShadow: '0 0 8px rgba(236, 104, 31, 0.6)'
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.8, 1]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
          <p className="text-center text-sm font-medium text-purple-600 mt-3">
            Redirection vers les groupes...
          </p>
        </motion.div>
      </motion.div>

      {/* Bouton "Passer" */}
      <AnimatePresence>
        {showSkipButton && (
          <motion.button
            onClick={handleSkip}
            className="fixed bottom-8 right-8 bg-transparent border border-gray-300 text-gray-600 px-4 py-2 rounded-xl text-sm font-medium hover:border-purple-600 hover:text-purple-600 transition-all duration-200 hover:scale-105 flex items-center space-x-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            data-testid="button-skip-success"
          >
            <span>Passer</span>
            <ArrowRightIcon className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileSetupSuccessScreen;