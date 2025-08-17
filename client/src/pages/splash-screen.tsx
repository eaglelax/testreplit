import { motion } from "framer-motion";

// Import du nouveau logo Club O
import logoClubO from "@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png";

const SplashScreen = () => {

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
      {/* Container centré pour logo + texte */}
      <div className="flex flex-col items-center justify-center">
        {/* Logo Club O avec animation de fondu - proportions doublées */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={logoVariants}
          className="mb-6 flex items-center justify-center"
          data-testid="logo-container"
        >
          <img 
            src={logoClubO}
            alt="Club O - leclub"
            className="w-[512px] h-auto md:w-[640px] lg:w-[768px] drop-shadow-2xl max-w-[90vw] mt-[-75px] mb-[-75px] pt-[0px] pb-[0px]"
          />
        </motion.div>

        {/* Message de bienvenue */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={welcomeVariants}
          className="text-center space-y-3"
          data-testid="welcome-message"
        >
          <h1 className="text-white text-2xl md:text-3xl font-manrope font-bold">
            Bienvenue dans Club O
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-inter">
            Votre application de services premium
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SplashScreen;