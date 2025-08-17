import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

// Import des assets officiels Club O
import logoOSansPoint from "@assets/LOGO O sans POINT ORBITE ORANGE_1755412268066.png";
import pointOrbiteOrange from "@assets/POINT ORBITE ORANGE_1755412268067.png";
import texteLeClub from "@assets/TEXTE LE CLUB_1755412268067.png";

const SplashScreen = () => {
  const [, setLocation] = useLocation();
  const [animationComplete, setAnimationComplete] = useState(false);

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.5, ease: "easeOut" }
    }
  };

  // Variantes d'animation pour la balle de tennis
  const ballVariants = {
    hidden: { 
      opacity: 0, 
      x: -800, 
      y: 0 
    },
    bouncing: {
      opacity: 1,
      x: [
        -800, -600, -450, -330, -240, -170, -120, -80, -50, -30, -15, 0
      ],
      y: [
        0, -120, 0, -100, 0, -80, 0, -60, 0, -40, 0, 0
      ],
      transition: {
        duration: 5.5,
        delay: 1.5,
        ease: "easeOut",
        times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 1]
      }
    },
    orbiting: {
      x: [0, 50, 80, 50, -20, -50, -50],
      y: [0, -50, 0, 50, 80, 50, 50],
      transition: {
        duration: 1.5,
        delay: 7,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1]
      }
    }
  };

  // Variantes d'animation pour le texte
  const textVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 1.5, 
        delay: 8.5,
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

      {/* Container principal du logo */}
      <div className="relative mb-8 flex items-center justify-center" style={{ width: '200px', height: '200px' }}>
        {/* Logo O sans point */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={logoVariants}
          className="absolute inset-0 flex items-center justify-center z-10"
          data-testid="logo-base"
        >
          <img 
            src={logoOSansPoint}
            alt="Logo Club O"
            className="w-32 h-32 md:w-40 md:h-40 drop-shadow-2xl"
          />
        </motion.div>

        {/* Point orange animé (balle de tennis) */}
        <motion.div
          initial="hidden"
          animate={["bouncing", "orbiting"]}
          variants={ballVariants}
          className="absolute top-1/2 left-1/2 z-20"
          style={{ transform: 'translate(-50%, -50%)' }}
          data-testid="orange-point"
        >
          <img 
            src={pointOrbiteOrange}
            alt="Point orange"
            className="w-8 h-8 md:w-10 md:h-10 drop-shadow-lg"
          />
        </motion.div>
      </div>

      {/* Texte "leclub" */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={textVariants}
        data-testid="club-text"
      >
        <img 
          src={texteLeClub}
          alt="leclub"
          className="w-32 h-8 md:w-40 md:h-10"
        />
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
          <div>Animation: Tennis Ball Genesis</div>
          <div>Durée: 10 secondes</div>
          <div>Assets: Officiels Club O</div>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;