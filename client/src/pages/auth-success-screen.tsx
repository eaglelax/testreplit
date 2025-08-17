import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckIcon, HandRaisedIcon } from "@heroicons/react/24/solid";

const AuthSuccessScreen = () => {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger haptic feedback on load
    if (navigator.vibrate) {
      setTimeout(() => {
        navigator.vibrate([100, 50, 100]);
      }, 600);
    }

    // Show content after initial animation
    setTimeout(() => {
      setShowContent(true);
    }, 300);

    // Start progress animation after delay
    setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            // Auto-redirect after completion
            setTimeout(() => {
              if (navigator.vibrate) {
                navigator.vibrate([100, 50, 100]);
              }
              // Navigate to next screen
              console.log("Navigate to profile type selection");
            }, 200);
            return 100;
          }
          return prev + 1;
        });
      }, 20); // 2000ms / 100 steps = 20ms per step

      return () => clearInterval(interval);
    }, 1000);
  }, []);

  const handleSkip = () => {
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    console.log("Navigate to profile type selection");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSkip();
    }
  };

  // Calculate progress for circular ring
  const circumference = 163.36;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative px-4 cursor-pointer"
      style={{ 
        background: `radial-gradient(circle at center, #492884, #1C1636)` 
      }}
      onClick={handleSkip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      data-testid="auth-success-screen"
    >
      {/* Particules orbitales */}
      <div className="absolute top-1/2 left-1/2">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-club-o-orange rounded-full opacity-80"
            style={{
              top: "50%",
              left: "50%",
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 4 - i * 0.5,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div 
              className="w-1 h-1 bg-club-o-orange rounded-full"
              style={{
                transform: `translateX(${100 + i * 20}px)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Container principal */}
      <div className="text-center relative z-10">
        
        {/* Animation checkmark avec glow orbital */}
        <div className="relative mb-8">
          <div className="checkmark-container mx-auto relative">
            {/* Orbital glow */}
            <motion.div
              className="absolute w-32 sm:w-40 h-32 sm:h-40 border-2 border-club-o-orange rounded-full opacity-30 top-1/2 left-1/2"
              style={{ transform: "translate(-50%, -50%)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <div 
                className="absolute w-2 h-2 bg-club-o-orange rounded-full top-0 left-1/2 transform -translate-x-1/2 -translate-y-1"
                style={{ boxShadow: "0 0 10px #EC681F" }}
              />
            </motion.div>

            {/* Checkmark circle */}
            <motion.div
              className="w-24 sm:w-30 h-24 sm:h-30 bg-white rounded-full flex items-center justify-center mx-auto relative z-10"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 100 }}
              style={{
                boxShadow: "0 0 0 0 rgba(236, 104, 31, 0.7)",
                animation: "checkmarkPulse 2s ease-out infinite",
              }}
            >
              <motion.div
                initial={{ scale: 0, rotate: -45, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              >
                <CheckIcon className="w-10 sm:w-12 h-10 sm:h-12 text-club-o-purple" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Textes animés */}
        {showContent && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Authentification réussie !
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            >
              <p className="text-lg md:text-xl text-white opacity-90 mb-2">
                Bienvenue dans Club O
              </p>
              <p className="text-sm md:text-base text-white opacity-70">
                Préparation de votre espace personnel...
              </p>
            </motion.div>
          </>
        )}
      </div>

      {/* Progress ring pour auto-transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-15 h-15"
      >
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 60 60">
          <circle 
            cx="30" 
            cy="30" 
            r="26" 
            stroke="rgba(255,255,255,0.2)" 
            strokeWidth="4" 
            fill="none" 
          />
          <circle 
            cx="30" 
            cy="30" 
            r="26" 
            stroke="#EC681F" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-75 ease-linear"
          />
        </svg>
      </motion.div>

      {/* Skip hint */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
      >
        <p className="text-white opacity-60 text-sm flex items-center">
          <HandRaisedIcon className="w-4 h-4 mr-2" />
          Touchez pour continuer
        </p>
      </motion.div>

      {/* Keyframe styles in CSS */}
      <style jsx>{`
        @keyframes checkmarkPulse {
          0% { box-shadow: 0 0 0 0 rgba(236, 104, 31, 0.7); }
          70% { box-shadow: 0 0 0 20px rgba(236, 104, 31, 0); }
          100% { box-shadow: 0 0 0 0 rgba(236, 104, 31, 0); }
        }
        
        .checkmark-container .bg-white {
          animation: checkmarkPulse 2s ease-out infinite;
        }

        @media (max-width: 768px) {
          .checkmark-container {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthSuccessScreen;