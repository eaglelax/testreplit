import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

// Import des assets officiels Club O
import logoOSansPoint from "@assets/LOGO O sans POINT ORBITE ORANGE_1755412268066.png";
import pointOrbiteOrange from "@assets/POINT ORBITE ORANGE_1755412268067.png";
import texteLeClub from "@assets/TEXTE LE CLUB_1755412268067.png";

const SplashScreen = () => {
  const [, setLocation] = useLocation();
  const [animationPhase, setAnimationPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);
  const [showSkipHint, setShowSkipHint] = useState(true);
  
  const logoControls = useAnimation();
  const pointControls = useAnimation();
  const textControls = useAnimation();
  
  const animationStartTime = useRef<number | null>(null);
  const animationFrameRef = useRef<number>();

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Animation phases configuration pour 10 secondes
  const phases = [
    { name: 'Logo Appear', start: 0, end: 1500 },        // 0-1.5s: Logo O apparaît
    { name: 'Ball Bounce', start: 1500, end: 7000 },     // 1.5-7s: Balle de tennis rebond
    { name: 'Orbit Motion', start: 7000, end: 8500 },    // 7-8.5s: Mouvement orbital
    { name: 'Text Appear', start: 8500, end: 10000 }     // 8.5-10s: Texte apparaît
  ];

  // Logo O Component (sans point)
  const LogoO = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={logoControls}
      className="relative z-10"
      data-testid="logo-base"
    >
      <img 
        src={logoOSansPoint}
        alt="Logo Club O"
        className="w-32 h-32 md:w-40 md:h-40 drop-shadow-2xl"
      />
    </motion.div>
  );

  // Orange Point Component (balle de tennis)
  const OrangePoint = () => (
    <motion.div
      initial={{ opacity: 0, x: -800, y: 0 }}
      animate={pointControls}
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
  );

  // Club Text Component
  const ClubText = () => (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={textControls}
      data-testid="club-text"
    >
      <img 
        src={texteLeClub}
        alt="leclub"
        className="w-32 h-8 md:w-40 md:h-10"
      />
    </motion.div>
  );

  // Execute phase-specific animations
  const executePhaseAction = async (phaseIndex: number) => {
    if (isSkipped) return;

    switch(phaseIndex) {
      case 0: // Logo Appear (0-1.5s) - Logo O sans point apparaît en fondu
        await logoControls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 1.5, ease: "easeOut" }
        });
        break;
        
      case 1: // Ball Bounce (1.5-7s) - Balle de tennis rebondit comme une vraie balle
        await pointControls.start({
          opacity: 1,
          x: [
            -800, -600, -450, -330, -240, -170, -120, -80, -50, -30, -15, 0
          ],
          y: [
            0, -120, 0, -100, 0, -80, 0, -60, 0, -40, 0, 0
          ],
          transition: {
            duration: 5.5,
            ease: "easeOut",
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 1]
          }
        });
        break;
        
      case 2: // Orbit Motion (7-8.5s) - Tourne autour du logo puis se positionne
        await pointControls.start({
          x: [0, 50, 80, 50, -20, -50, -20],
          y: [0, -50, 0, 50, 80, 50, 50],
          transition: {
            duration: 1.5,
            ease: "easeInOut",
            times: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1]
          }
        });
        break;
        
      case 3: // Text Appear (8.5-10s) - Texte "leclub" apparaît en fondu
        await textControls.start({
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 1.5, ease: "easeOut" }
        });
        break;
    }
  };

  // Reduced motion animation
  const startReducedMotionAnimation = async () => {
    // Simple sequential fade-in for accessibility
    await logoControls.start({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    });
    
    await pointControls.start({
      opacity: 1,
      x: -50,
      y: 50,
      transition: { duration: 0.5, ease: "easeOut" }
    });
    
    await textControls.start({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    });
    
    setTimeout(() => {
      completeAnimation();
    }, 500);
  };

  // Main animation loop
  const animationLoop = (timestamp: number) => {
    if (isSkipped || !animationStartTime.current) return;

    const elapsed = timestamp - animationStartTime.current;
    const totalDuration = 10000; // 10 seconds
    const newProgress = Math.min(elapsed / totalDuration, 1);
    
    setProgress(newProgress);

    // Determine current phase
    const currentPhase = phases.findIndex(phase => 
      elapsed >= phase.start && elapsed < phase.end
    );
    
    if (currentPhase !== -1 && currentPhase !== animationPhase) {
      setAnimationPhase(currentPhase);
      executePhaseAction(currentPhase);
    }

    // Continue animation or complete
    if (newProgress < 1) {
      animationFrameRef.current = requestAnimationFrame(animationLoop);
    } else {
      completeAnimation();
    }
  };

  // Skip animation function
  const skipAnimation = () => {
    if (isSkipped) return;
    
    setIsSkipped(true);
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    // Show final state immediately
    logoControls.set({ opacity: 1, scale: 1 });
    pointControls.set({ opacity: 1, x: -50, y: 50 });
    textControls.set({ opacity: 1, y: 0, scale: 1 });
    setProgress(1);
    
    // Complete after short delay
    setTimeout(completeAnimation, 400);
  };

  // Complete animation and redirect
  const completeAnimation = () => {
    setTimeout(() => {
      setLocation('/home');
    }, 500);
  };

  // Initialize animation
  useEffect(() => {
    if (prefersReducedMotion) {
      startReducedMotionAnimation();
      return;
    }

    animationStartTime.current = performance.now();
    animationFrameRef.current = requestAnimationFrame(animationLoop);
    
    // Hide skip hint after 3 seconds
    const hintTimer = setTimeout(() => {
      setShowSkipHint(false);
    }, 3000);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      clearTimeout(hintTimer);
    };
  }, []);

  // Event handlers
  const handleSkip = () => {
    skipAnimation();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      skipAnimation();
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-8 bg-club-o-bg cursor-pointer"
      onClick={handleSkip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label="Appuyez pour passer l'animation"
      data-testid="splash-container"
    >
      {/* Skip Hint */}
      <AnimatePresence>
        {showSkipHint && (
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
        )}
      </AnimatePresence>

      {/* Main Logo Container */}
      <div className="relative mb-8 logo-container">
        <LogoO />
        <OrangePoint />
      </div>

      {/* Club Text */}
      <ClubText />

      {/* Loading Progress Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-club-o-orange rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.1, ease: "easeOut" }}
            data-testid="progress-bar"
          />
        </div>
      </div>

      {/* Debug Info (Development only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-4 left-4 text-white/40 text-xs font-mono">
          <div data-testid="debug-phase">Phase: {animationPhase + 1}</div>
          <div data-testid="debug-progress">Progress: {(progress * 100).toFixed(1)}%</div>
          <div data-testid="debug-time">Time: {((progress * 10)).toFixed(1)}s</div>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;
