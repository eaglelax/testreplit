import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

// Import du nouveau logo Club O
import logoClubO from "@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png";

const SplashScreen = () => {
  const [, setLocation] = useLocation();

  // Lancer l'animation automatiquement et rediriger après 10 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation('/home');
    }, 10000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  // Fonction pour passer l'animation
  const skipAnimation = () => {
    setLocation('/home');
  };

  // Variantes d'animation pour le logo
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 3, 
        ease: "easeOut",
        delay: 1
      }
    }
  };

  // Variantes d'animation pour le message de bienvenue
  const welcomeVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 2, 
        delay: 6,
        ease: "easeOut" 
      }
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-8 bg-club-o-bg cursor-pointer"
      onClick={skipAnimation}
      role="button"
      aria-label="Appuyez pour passer l'animation"
      data-testid="splash-container"
    >
      {/* Hint pour passer l'animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-8 right-8 z-20"
      >
        <motion.div
          animate={{ 
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-white/60 text-sm font-inter"
          data-testid="skip-hint"
        >
          Appuyez pour passer
        </motion.div>
      </motion.div>

      {/* Logo Club O avec animation de fondu */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={logoVariants}
        className="mb-12 flex items-center justify-center"
        data-testid="logo-container"
      >
        <img 
          src={logoClubO}
          alt="Club O - leclub"
          className="w-64 h-auto md:w-80 lg:w-96 drop-shadow-2xl"
        />
      </motion.div>

      {/* Message de bienvenue */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={welcomeVariants}
        className="text-center space-y-4"
        data-testid="welcome-message"
      >
        <h1 className="text-white text-2xl md:text-3xl font-manrope font-bold">
          Bienvenue dans Club O
        </h1>
        <p className="text-white/80 text-lg md:text-xl font-inter">
          Votre application de services premium
        </p>
        <div className="flex items-center justify-center space-x-2 text-white/60">
          <div className="w-2 h-2 bg-club-o-orange rounded-full animate-pulse"></div>
          <span className="text-sm font-inter">Chargement en cours...</span>
        </div>
      </motion.div>

      {/* Barre de progression */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-club-o-orange rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 10, ease: "linear" }}
            data-testid="progress-bar"
          />
        </div>
      </div>

      {/* Debug Info (Development only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-4 left-4 text-white/40 text-xs font-mono">
          <div>Animation: Simple Logo Fade</div>
          <div>Durée: 10 secondes</div>
          <div>Logo: Club O 2025</div>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;