import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

// Import du nouveau logo Club O
import logoClubO from "@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png";

const SplashScreen = () => {
  const [, setLocation] = useLocation();

  // Pas de redirection automatique - l'utilisateur reste sur le splash screen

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
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-8 bg-club-o-bg"
      data-testid="splash-container"
    >


      {/* Logo Club O avec animation de fondu - proportions doublées */}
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
          className="w-[512px] h-auto md:w-[640px] lg:w-[768px] drop-shadow-2xl max-w-[90vw]"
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

      {/* Debug Info (Development only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-4 left-4 text-white/40 text-xs font-mono">
          <div>Animation: Logo Fade Statique</div>
          <div>Logo: Club O 2025 (Taille doublée)</div>
          <div>Pas de redirection automatique</div>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;