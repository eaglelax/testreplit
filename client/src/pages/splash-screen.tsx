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
    </div>
  );
};

export default SplashScreen;