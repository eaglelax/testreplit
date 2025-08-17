// PAGE 22 - ProfileSetupSuccessScreen (/profile/setup-success)
import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckIcon,
  UserIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

interface Confetti {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  size: number;
  velocityX: number;
  velocityY: number;
  shape: 'circle' | 'square' | 'triangle';
}

const ProfileSetupSuccessScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [progress, setProgress] = useState(0);
  const [showSkipButton, setShowSkipButton] = useState(false);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [showExplosion, setShowExplosion] = useState(false);

  // Génération des confettis
  const generateConfetti = () => {
    const colors = ['#EC681F', '#492884', '#FFD700', '#FF6B9D', '#4ECDC4', '#45B7D1'];
    const shapes: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];
    
    const newConfetti: Confetti[] = [];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 80; i++) {
      // Angle pour la propagation circulaire
      const angle = (i / 80) * 2 * Math.PI;
      const radius = Math.random() * 300 + 100; // Distance de propagation
      const speed = Math.random() * 8 + 6; // Vitesse de propagation
      
      newConfetti.push({
        id: i,
        x: centerX, // Départ du centre
        y: centerY, // Départ du centre
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        size: Math.random() * 10 + 6,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        shape: shapes[Math.floor(Math.random() * shapes.length)]
      });
    }
    
    setConfetti(newConfetti);
  };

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

    // Déclencher l'explosion de confettis après 0.8 secondes
    const confettiTimer = setTimeout(() => {
      setShowExplosion(true);
      generateConfetti();
    }, 800);

    return () => {
      clearTimeout(timer);
      clearTimeout(skipTimer);
      clearTimeout(progressTimer);
      clearTimeout(confettiTimer);
    };
  }, [setLocation]);

  const handleSkip = () => {
    setLocation('/groups/join');
  };

  // Composant Confetti
  const ConfettiPiece: React.FC<{ confetti: Confetti }> = ({ confetti }) => {
    const getShape = () => {
      switch (confetti.shape) {
        case 'circle':
          return (
            <div 
              className="rounded-full"
              style={{
                width: confetti.size,
                height: confetti.size,
                backgroundColor: confetti.color
              }}
            />
          );
        case 'square':
          return (
            <div 
              style={{
                width: confetti.size,
                height: confetti.size,
                backgroundColor: confetti.color
              }}
            />
          );
        case 'triangle':
          return (
            <div 
              style={{
                width: 0,
                height: 0,
                borderLeft: `${confetti.size / 2}px solid transparent`,
                borderRight: `${confetti.size / 2}px solid transparent`,
                borderBottom: `${confetti.size}px solid ${confetti.color}`
              }}
            />
          );
        default:
          return null;
      }
    };

    return (
      <motion.div
        className="absolute pointer-events-none"
        initial={{
          x: confetti.x,
          y: confetti.y,
          rotate: confetti.rotation,
          opacity: 0,
          scale: 0
        }}
        animate={{
          x: confetti.x + confetti.velocityX * 50, // Propagation circulaire plus large
          y: confetti.y + confetti.velocityY * 50,
          rotate: confetti.rotation + 1080, // Plus de rotation
          opacity: [0, 1, 1, 0], // Apparition puis disparition
          scale: [0, 1.2, 1, 0] // Effet d'expansion
        }}
        transition={{
          duration: 4,
          ease: "easeOut",
          times: [0, 0.1, 0.7, 1] // Timing pour opacity et scale
        }}
      >
        {getShape()}
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen relative bg-white overflow-hidden">
      {/* Explosion de confettis - Derrière le contenu */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AnimatePresence>
          {showExplosion && confetti.map((piece) => (
            <ConfettiPiece key={piece.id} confetti={piece} />
          ))}
        </AnimatePresence>
      </div>

      {/* Contenu principal */}
      <motion.div 
        className="relative z-20 min-h-screen flex flex-col items-center justify-center p-6"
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