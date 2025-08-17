import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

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

  // Animation phases configuration
  const phases = [
    { name: 'Logo Appear', start: 0, end: 1000 },
    { name: 'Ball Bounce', start: 1000, end: 6000 },
    { name: 'Orbit Motion', start: 6000, end: 8000 },
    { name: 'Text Appear', start: 8000, end: 10000 }
  ];

  // Logo O SVG Component
  const LogoO = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={logoControls}
      className="relative"
      data-testid="logo-base"
    >
      <svg 
        width="120" 
        height="120" 
        viewBox="0 0 120 120" 
        className="drop-shadow-2xl"
      >
        <circle 
          cx="60" 
          cy="60" 
          r="50" 
          fill="none" 
          stroke="#492884" 
          strokeWidth="20"
        />
      </svg>
    </motion.div>
  );

  // Orange Point Component
  const OrangePoint = () => (
    <motion.div
      initial={{ opacity: 0, x: -1000, y: 0 }}
      animate={pointControls}
      className="absolute top-1/2 left-1/2 w-6 h-6 bg-club-o-orange rounded-full shadow-lg z-10"
      style={{ transform: 'translate(-50%, -50%)' }}
      data-testid="orange-point"
    />
  );

  // Club Text Component
  const ClubText = () => (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={textControls}
      data-testid="club-text"
    >
      <h1 className="text-white text-4xl font-bold font-manrope tracking-wider">
        le<span className="text-club-o-orange">club</span>
      </h1>
    </motion.div>
  );

  // Execute phase-specific animations
  const executePhaseAction = async (phaseIndex: number) => {
    if (isSkipped) return;

    switch(phaseIndex) {
      case 0: // Logo Appear (0-1s)
        await logoControls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 1, ease: "easeOut" }
        });
        break;
        
      case 1: // Ball Bounce (1-6s)
        await pointControls.start({
          opacity: 1,
          x: [
            -1000, -600, -400, -250, -150, -80, -40, -20, -10, -5, 0
          ],
          y: [
            0, -80, 0, -60, 0, -40, 0, -20, 0, -10, 0
          ],
          transition: {
            duration: 5,
            ease: "easeOut",
            times: [0, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95, 1]
          }
        });
        break;
        
      case 2: // Orbit Motion (6-8s)
        await pointControls.start({
          x: [0, 40, 60, 40, -20],
          y: [0, -40, 0, 40, 20],
          transition: {
            duration: 2,
            ease: "easeInOut",
            times: [0, 0.25, 0.5, 0.75, 1]
          }
        });
        break;
        
      case 3: // Text Appear (8-10s)
        await textControls.start({
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 1, ease: "easeOut" }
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
      x: -20,
      y: 20,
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
    pointControls.set({ opacity: 1, x: -20, y: 20 });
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
