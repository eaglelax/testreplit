import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const MaintenanceScreen = () => {
  const [retryCount, setRetryCount] = useState(0);
  const [lastCheckTime, setLastCheckTime] = useState(new Date());
  const [isRetrying, setIsRetrying] = useState(false);
  const [timeAgo, setTimeAgo] = useState("il y a 30s");

  // Mise à jour automatique du temps
  useEffect(() => {
    const updateLastCheck = () => {
      const now = new Date();
      const diffSeconds = Math.floor((now.getTime() - lastCheckTime.getTime()) / 1000);
      
      if (diffSeconds < 60) {
        setTimeAgo(`il y a ${diffSeconds}s`);
      } else {
        const diffMinutes = Math.floor(diffSeconds / 60);
        setTimeAgo(`il y a ${diffMinutes}min`);
      }
    };

    const interval = setInterval(updateLastCheck, 1000);
    return () => clearInterval(interval);
  }, [lastCheckTime]);

  // Auto-retry toutes les 30 secondes
  useEffect(() => {
    const autoRetry = setInterval(() => {
      if (retryCount < 10) {
        setLastCheckTime(new Date());
        console.log('Vérification automatique du service...');
      }
    }, 30000);

    return () => clearInterval(autoRetry);
  }, [retryCount]);

  const retryConnection = () => {
    setIsRetrying(true);
    
    setTimeout(() => {
      setIsRetrying(false);
      setRetryCount(prev => prev + 1);
      setLastCheckTime(new Date());
      
      // Simulation : après 5 tentatives, suggérer le contact support
      if (retryCount >= 4) {
        alert('Service toujours indisponible. Notre équipe support est notifiée. Vous pouvez nous contacter pour plus d\'informations.');
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-club-o-bg">
      <div className="w-full max-w-md">
        {/* Card principale */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-3xl shadow-lg p-8 text-center"
          style={{
            boxShadow: '0 4px 16px rgba(73, 40, 132, 0.15), 0 0 0 1px rgba(73, 40, 132, 0.1)',
            animation: 'pulse-glow 3s ease-in-out infinite'
          }}
          data-testid="maintenance-card"
        >
          
          {/* Logo Club O */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-club-o-purple to-club-o-orange rounded-full flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
          </div>
          
          {/* Icône maintenance avec animation orbitale */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
              <motion.svg 
                className="w-8 h-8 text-purple-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ rotate: 360 }}
                transition={{ 
                  duration: 4, 
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop"
                }}
                whileHover={{ animationPlayState: "paused" }}
                data-testid="maintenance-icon"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </motion.svg>
            </div>
          </div>
          
          {/* Titre */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4 font-manrope">
            Maintenance en cours
          </h1>
          
          {/* Description */}
          <p className="text-gray-600 text-base leading-6 mb-6 max-w-sm mx-auto font-inter">
            Nous mettons à jour Club O pour vous offrir une expérience encore meilleure. La reprise du service est imminente.
          </p>
          
          {/* Statut avec progress ring */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 84 84">
                <circle 
                  className="fill-none stroke-gray-200 stroke-[3]" 
                  cx="42" 
                  cy="42" 
                  r="40"
                />
                <motion.circle 
                  className="fill-none stroke-club-o-purple stroke-[3]" 
                  style={{ strokeLinecap: "round" }}
                  cx="42" 
                  cy="42" 
                  r="40"
                  initial={{ strokeDasharray: "251.2", strokeDashoffset: "251.2" }}
                  animate={{ strokeDashoffset: "0" }}
                  transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                />
                <motion.circle 
                  className="fill-club-o-orange" 
                  cx="82" 
                  cy="42" 
                  r="3"
                  animate={{ 
                    transform: "rotate(360deg) translateX(40px) rotate(-360deg)"
                  }}
                  transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                  style={{ transformOrigin: "42px 42px" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Informations de statut */}
          <div className="text-sm text-gray-500 mb-6 space-y-2 font-inter">
            <div className="flex items-center justify-center">
              <span>Maintenance en cours</span>
              <motion.span 
                className="ml-2 w-2 h-2 bg-orange-500 rounded-full"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
              />
            </div>
            <div>Temps estimé : ~15 minutes</div>
            <div>Dernière vérification : <span>{timeAgo}</span></div>
          </div>
          
          {/* Actions */}
          <div className="space-y-3 mb-6">
            <motion.button 
              className="w-full h-12 bg-club-o-purple hover:bg-club-o-orange text-white rounded-xl font-semibold text-base flex items-center justify-center transition-all duration-150 font-inter"
              onClick={retryConnection}
              disabled={isRetrying}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="retry-button"
            >
              {isRetrying ? (
                <>
                  <motion.svg 
                    className="w-4 h-4 mr-2" 
                    fill="none" 
                    viewBox="0 0 24 24"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, ease: "linear", repeat: Infinity }}
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </motion.svg>
                  Vérification...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Réessayer maintenant
                </>
              )}
            </motion.button>
            <motion.button 
              className="w-full h-12 bg-transparent text-club-o-purple border-2 border-club-o-purple hover:bg-club-o-purple hover:text-white rounded-xl font-semibold text-base transition-all duration-150 font-inter"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="contact-button"
            >
              Nous contacter
            </motion.button>
          </div>
          
          {/* Footer */}
          <div className="text-xs text-gray-400 leading-5 font-inter">
            Merci pour votre patience • Support disponible 24/7
          </div>
          
        </motion.div>
      </div>


    </div>
  );
};

export default MaintenanceScreen;