import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// Import du nouveau logo Club O
import logoClubO from "@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png";
import welcomeBackgroundMobileUrl from '@assets/welcome_background_mobile.png';
import welcomeBackgroundTabletUrl from '@assets/welcome_background_tablet.png';
import welcomeBackgroundDesktopUrl from '@assets/welcome_background_desktop.png';

const SplashScreen = () => {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Timer pour le chargement complet (10 secondes)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingComplete(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  // Variantes d'animation pour le logo avec croissance lente
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { 
      opacity: 1, 
      scale: [0.5, 1.2],
      transition: { 
        opacity: { duration: 1, ease: "easeOut" },
        scale: { 
          duration: 10, 
          ease: "easeOut",
          times: [0, 1]
        }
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

  // Variantes pour le bouton PASSER
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.5,
        ease: "easeOut" 
      }
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 sm:px-8 bg-gradient-to-br from-club-o-purple to-purple-800"
      data-testid="splash-container"
    >
      {/* Images d'arrière-plan responsives */}
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center bg-no-repeat sm:hidden"
        style={{
          backgroundImage: `url(${welcomeBackgroundMobileUrl})`,
          filter: 'blur(2px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center bg-no-repeat hidden sm:block md:hidden"
        style={{
          backgroundImage: `url(${welcomeBackgroundTabletUrl})`,
          filter: 'blur(2px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center bg-no-repeat hidden md:block"
        style={{
          backgroundImage: `url(${welcomeBackgroundDesktopUrl})`,
          filter: 'blur(2px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      {/* Container centré pour logo + texte */}
      <div className="flex flex-col items-center justify-center">
        {/* Logo Club O avec animation de croissance et pulse sur le cercle violet */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={logoVariants}
          className="mb-6 flex items-center justify-center relative"
          data-testid="logo-container"
        >
          <div className="relative">
            <img 
              src={logoClubO}
              alt="Club O - leclub"
              className="w-[280px] h-auto sm:w-[400px] md:w-[512px] lg:w-[640px] xl:w-[768px] drop-shadow-2xl max-w-[85vw] sm:max-w-[90vw] mt-[-40px] mb-[-40px] sm:mt-[-60px] sm:mb-[-60px] md:mt-[-73px] md:mb-[-73px]"
            />
            {/* Effet pulse comme un battement de cœur */}
            <motion.div
              className="absolute top-[15%] left-[15%] w-[70%] h-[70%] pointer-events-none"
              animate={{
                scale: [1, 1.15, 1.05, 1.25, 1],
                opacity: [0.5, 0.8, 0.6, 1, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.4, 0.6, 1]
              }}
            >
              <div className="w-full h-full bg-club-o-purple/60 rounded-full blur-md shadow-lg shadow-club-o-purple/50" />
            </motion.div>
          </div>
        </motion.div>

        {/* Message de bienvenue */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={welcomeVariants}
          className="text-center space-y-3"
          data-testid="welcome-message"
        >
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-manrope font-bold px-4">Bienvenue dans Le Club O</h1>
        </motion.div>

        {/* Bouton PASSER (apparaît après 10 secondes) */}
        {loadingComplete && (
          <motion.button
            initial="hidden"
            animate="visible"
            variants={buttonVariants}
            className="mt-6 sm:mt-8 bg-club-o-orange hover:bg-club-o-orange/80 text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-full font-manrope font-semibold text-base sm:text-lg transition-colors shadow-lg"
            data-testid="skip-button"
          >
            PASSER
          </motion.button>
        )}
      </div>
      {/* Barre de progression */}
      <div className="absolute bottom-16 sm:bottom-20 left-1/2 transform -translate-x-1/2 w-64 sm:w-80 max-w-[85vw] sm:max-w-[90vw]">
        <div className="w-full h-1.5 sm:h-2 bg-white/20 rounded-full overflow-hidden mb-3 sm:mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-club-o-purple to-club-o-orange rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 10, ease: "linear" }}
            data-testid="progress-bar"
          />
        </div>
        <div className="text-center text-white/60 text-xs sm:text-sm font-inter">
          Chargement en cours...
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;