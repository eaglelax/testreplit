// PAGE 22 - ProfileSetupSuccessScreen (/profile/setup-success)
import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface Confetti {
  id: number;
  x: number;
  y: number;
  endX: number;
  endY: number;
  color: string;
  rotation: number;
  size: number;
  shape: 'circle' | 'square' | 'triangle';
}

const ProfileSetupSuccessScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [showExplosion, setShowExplosion] = useState(false);


  // Génération des confettis depuis le centre avec explosion circulaire
  const generateConfetti = () => {
    const colors = ['#492884', '#EC681F', '#F59E0B', '#10B981', '#EF4444'];
    const shapes: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];
    
    const newConfetti: Confetti[] = [];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const confettiCount = 80;
    
    for (let i = 0; i < confettiCount; i++) {
      // Direction aléatoire (360 degrés)
      const angle = (Math.PI * 2 * i) / confettiCount + (Math.random() - 0.5) * 0.5;
      const velocity = 200 + Math.random() * 300;
      const distance = velocity * 2;

      // Calcul de la position finale
      const endX = centerX + Math.cos(angle) * distance;
      const endY = centerY + Math.sin(angle) * distance + 200; // Ajout de gravité
      
      newConfetti.push({
        id: i,
        x: centerX,
        y: centerY,
        endX,
        endY,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        size: Math.random() * 6 + 4,
        shape: shapes[Math.floor(Math.random() * shapes.length)]
      });
    }
    
    setConfetti(newConfetti);
  };

  useEffect(() => {
    // Animation de l'icône de succès puis confettis
    const confettiTimer = setTimeout(() => {
      setShowExplosion(true);
      generateConfetti();
    }, 300);

    return () => {
      clearTimeout(confettiTimer);
    };
  }, [setLocation]);

  // Gestion du clic pour passer
  const handleClick = () => {
    setLocation('/groups/join');
  };

  // Composant Confetti
  const ConfettiPiece: React.FC<{ confetti: Confetti }> = ({ confetti }) => {
    const getShape = () => {
      const style = {
        width: confetti.shape === 'triangle' ? 0 : confetti.size,
        height: confetti.shape === 'triangle' ? 0 : confetti.size,
        backgroundColor: confetti.shape !== 'triangle' ? confetti.color : 'transparent',
        borderRadius: confetti.shape === 'circle' ? '50%' : '0',
        borderLeft: confetti.shape === 'triangle' ? `${confetti.size / 2}px solid transparent` : 'none',
        borderRight: confetti.shape === 'triangle' ? `${confetti.size / 2}px solid transparent` : 'none',
        borderBottom: confetti.shape === 'triangle' ? `${confetti.size}px solid ${confetti.color}` : 'none',
      };

      return <div style={style} />;
    };

    return (
      <motion.div
        className="absolute pointer-events-none"
        initial={{
          x: confetti.x,
          y: confetti.y,
          rotate: confetti.rotation,
          opacity: 1,
          scale: 1
        }}
        animate={{
          x: confetti.endX,
          y: confetti.endY,
          rotate: confetti.rotation + (360 + Math.random() * 360),
          opacity: 0,
          scale: 0.3
        }}
        transition={{
          duration: 2,
          ease: "easeOut"
        }}
      >
        {getShape()}
      </motion.div>
    );
  };

  return (
    <div 
      className="min-h-screen bg-white flex items-center justify-center p-4 cursor-pointer"
      onClick={handleClick}
    >
      {/* Container de confettis */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <AnimatePresence>
          {showExplosion && confetti.map((piece) => (
            <ConfettiPiece key={piece.id} confetti={piece} />
          ))}
        </AnimatePresence>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 max-w-md w-full text-center">
        {/* Icône de succès avec glow */}
        <motion.div 
          className="mb-8 relative"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            delay: 0,
            type: "spring", 
            stiffness: 200,
            damping: 10
          }}
        >
          <div className="w-32 h-32 mx-auto bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <CheckCircleIcon className="w-16 h-16 text-white" />
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 w-32 h-32 mx-auto bg-purple-600 rounded-full opacity-30 blur-xl animate-pulse" />
        </motion.div>

        {/* Avatar utilisateur */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-orange-500 flex items-center justify-center">
            <span className="text-white font-inter font-semibold text-lg">JD</span>
          </div>
        </motion.div>

        {/* Nom utilisateur */}
        <motion.div 
          className="mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h1 className="font-manrope font-bold text-3xl text-gray-900">Bienvenue John !</h1>
        </motion.div>

        {/* Message de succès */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <p className="font-inter text-lg text-gray-600 leading-relaxed">
            Votre profil Club O a été créé avec succès.<br />
            Découvrez maintenant tous vos avantages exclusifs.
          </p>
        </motion.div>


      </div>
    </div>
  );
};

export default ProfileSetupSuccessScreen;