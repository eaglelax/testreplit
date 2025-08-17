import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const ErrorBoundaryScreen = () => {
  const [showDebug, setShowDebug] = useState(false);
  const [timestamp, setTimestamp] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setTimestamp(new Date().toISOString());
  }, []);

  const toggleDebug = () => {
    setShowDebug(!showDebug);
  };

  const copyDebugInfo = async () => {
    const debugInfo = `
CLUB O - Rapport d'erreur
========================
ID Erreur: ERR_BOUNDARY_2024_001
Timestamp: ${timestamp}
User Agent: ${navigator.userAgent}
URL: ${window.location.href}
Stack: ErrorBoundary.componentDidCatch()
    `;
    
    try {
      await navigator.clipboard.writeText(debugInfo);
      setCopySuccess(true);
      
      // Haptic feedback
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
      
      setTimeout(() => {
        setCopySuccess(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy debug info:', err);
    }
  };

  const reloadApp = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    window.location.reload();
  };

  const goBack = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    window.history.back();
  };

  return (
    <div 
      className="min-h-screen bg-club-o-bg flex items-center justify-center p-4 sm:p-5 font-inter"
      style={{
        background: "radial-gradient(ellipse at center, hsl(256, 52%, 12%) 0%, hsl(256, 50%, 8%) 100%)"
      }}
      data-testid="error-boundary-container"
    >
      <div className="w-full max-w-md mx-auto">
        {/* Main Error Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 0.6, 
            ease: [0.68, -0.55, 0.265, 1.55]
          }}
          className="bg-white rounded-3xl p-6 sm:p-8 text-center shadow-2xl"
          style={{ 
            boxShadow: "0 20px 64px rgba(73, 40, 132, 0.15)" 
          }}
          data-testid="error-card"
        >
          {/* Error Icon with shake animation */}
          <motion.div 
            className="mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 0.3,
              duration: 0.5,
              type: "spring",
              bounce: 0.4
            }}
          >
            <motion.svg 
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-18 md:h-18 mx-auto text-club-o-orange"
              fill="currentColor" 
              viewBox="0 0 24 24"
              animate={{
                x: [0, -2, 2, -2, 2, 0],
              }}
              transition={{
                delay: 0.8,
                duration: 0.5,
                ease: [0.68, -0.55, 0.265, 1.55]
              }}
              data-testid="error-icon"
            >
              <path 
                fillRule="evenodd" 
                d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" 
                clipRule="evenodd"
              />
            </motion.svg>
          </motion.div>
          
          {/* Title */}
          <motion.h1 
            className="font-manrope font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-900 mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            data-testid="error-title"
          >
            Une erreur s'est produite
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p 
            className="font-inter text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed px-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            data-testid="error-description"
          >
            Nous sommes désolés, quelque chose ne s'est pas passé comme prévu. Nos équipes ont été automatiquement notifiées.
          </motion.p>
          
          {/* Action Buttons */}
          <motion.div 
            className="space-y-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.button 
              className="w-full h-11 sm:h-12 bg-club-o-purple hover:bg-club-o-orange text-white rounded-xl font-medium text-sm sm:text-base transition-all duration-150 flex items-center justify-center"
              onClick={reloadApp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="reload-button"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              Recharger l'application
            </motion.button>
            
            <motion.button 
              className="w-full h-11 sm:h-12 border-2 border-club-o-purple text-club-o-purple bg-transparent hover:bg-club-o-purple hover:text-white rounded-xl font-medium text-sm sm:text-base transition-all duration-150"
              onClick={goBack}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="back-button"
            >
              Retour à la page précédente
            </motion.button>
          </motion.div>
          
          {/* Debug Toggle */}
          <motion.button 
            className="text-sm text-gray-500 hover:text-club-o-orange transition-colors duration-150 rounded px-2 py-1 flex items-center mx-auto"
            onClick={toggleDebug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            data-testid="debug-toggle"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {showDebug ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"/>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              )}
            </svg>
            {showDebug ? 'Masquer les détails techniques' : 'Afficher les détails techniques'}
          </motion.button>
          
          {/* Debug Panel */}
          <motion.div
            initial={false}
            animate={{
              height: showDebug ? "auto" : 0,
              opacity: showDebug ? 1 : 0,
              marginTop: showDebug ? 16 : 0
            }}
            transition={{ 
              duration: 0.3,
              ease: [0.68, -0.55, 0.265, 1.55]
            }}
            className="overflow-hidden"
          >
            <div 
              className="bg-gray-900 rounded-2xl p-4 border border-gray-700 text-left"
              data-testid="debug-panel"
            >
              <h3 className="font-medium text-club-o-orange mb-3 text-sm">Informations de débogage</h3>
              <div className="space-y-2 text-xs text-gray-400 font-mono">
                <div>
                  <span className="text-club-o-orange">ID Erreur:</span> ERR_BOUNDARY_2024_001
                </div>
                <div>
                  <span className="text-club-o-orange">Timestamp:</span> {timestamp}
                </div>
                <div>
                  <span className="text-club-o-orange">User Agent:</span> {navigator.userAgent.substring(0, 80)}...
                </div>
                <div>
                  <span className="text-club-o-orange">URL:</span> {window.location.href}
                </div>
                <div>
                  <span className="text-club-o-orange">Stack:</span> ErrorBoundary.componentDidCatch()
                </div>
              </div>
              
              {/* Copy Debug Info Button */}
              <motion.button 
                onClick={copyDebugInfo}
                className={`mt-3 text-xs px-3 py-1 rounded-lg transition-all duration-150 ${
                  copySuccess 
                    ? 'bg-club-o-orange text-white' 
                    : 'bg-club-o-purple text-white hover:bg-club-o-orange'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="copy-debug-button"
              >
                {copySuccess ? 'Copié !' : 'Copier les informations'}
              </motion.button>
            </div>
          </motion.div>
          
          {/* Footer Help */}
          <motion.div 
            className="mt-8 pt-6 border-t border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            data-testid="footer-help"
          >
            <p className="text-xs text-gray-400 leading-relaxed">
              Besoin d'aide ? Contactez notre support technique<br/>
              <a 
                href="mailto:support@clubo.ci" 
                className="text-club-o-purple hover:text-club-o-orange transition-colors"
              >
                support@clubo.ci
              </a> • 
              <a 
                href="tel:+22500000000" 
                className="text-club-o-purple hover:text-club-o-orange transition-colors"
              >
                +225 00 00 00 00
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ErrorBoundaryScreen;