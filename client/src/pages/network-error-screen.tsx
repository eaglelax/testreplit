import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { WifiOff, RotateCcw, Settings, Info, BookOpen, MessageCircle } from "lucide-react";

const NetworkErrorScreen = () => {
  const [screenSize, setScreenSize] = useState('large');
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  const [lastAttemptTime, setLastAttemptTime] = useState(Date.now());
  const [timeAgo, setTimeAgo] = useState("5s");
  const [connectionStatus, setConnectionStatus] = useState("Vérification de la connexion...");
  const maxRetries = 5;

  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Détection de la taille d'écran
  useEffect(() => {
    const updateScreenSize = () => {
      if (window.innerWidth < 640) {
        setScreenSize('small');
      } else if (window.innerWidth < 768) {
        setScreenSize('medium');
      } else {
        setScreenSize('large');
      }
    };

    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    return () => window.removeEventListener('resize', updateScreenSize);
  }, []);

  // Mise à jour du temps écoulé
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diffSeconds = Math.floor((now - lastAttemptTime) / 1000);
      
      if (diffSeconds < 60) {
        setTimeAgo(`${diffSeconds}s`);
      } else {
        const diffMinutes = Math.floor(diffSeconds / 60);
        setTimeAgo(`${diffMinutes}min`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastAttemptTime]);

  // Auto-retry toutes les 30 secondes
  useEffect(() => {
    const autoRetry = setInterval(() => {
      if (retryCount < maxRetries && !isRetrying) {
        retryConnection();
      }
    }, 30000);

    return () => clearInterval(autoRetry);
  }, [retryCount, isRetrying]);

  const retryConnection = () => {
    if (retryCount >= maxRetries) {
      setConnectionStatus("Impossible de se reconnecter");
      return;
    }

    setIsRetrying(true);
    setConnectionStatus("Tentative de reconnexion...");
    setRetryCount(prev => prev + 1);
    setLastAttemptTime(Date.now());

    // Simulation de tentative de reconnexion
    setTimeout(() => {
      setConnectionStatus("Connexion échouée");
      
      setTimeout(() => {
        setConnectionStatus("Vérification de la connexion...");
        setIsRetrying(false);
      }, 2000);
    }, 1500);
  };

  const openSettings = () => {
    console.log('Ouverture des paramètres réseau...');
  };

  const openCache = () => {
    console.log('Chargement du mode hors-ligne...');
  };

  const contactSupport = () => {
    console.log('Redirection vers le support...');
  };

  const SignalBars = () => (
    <div className="flex justify-center items-end space-x-1 mb-6 sm:mb-8">
      {[12, 18, 24, 30].map((height, index) => (
        <motion.div
          key={index}
          className={`w-1.5 rounded-full ${
            index < 2 ? 'bg-red-500' : index === 2 ? 'bg-club-o-orange' : 'bg-club-o-purple'
          }`}
          style={{ height: `${height}px` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: index * 0.1, duration: 0.3 }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-club-o-bg flex items-center justify-center p-4 sm:p-8" data-testid="network-error-container">
      <div className="w-full max-w-md mx-auto">
        {/* Card principale */}
        <motion.div 
          className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          data-testid="error-card"
        >
          {/* Logo Club O */}
          <motion.div 
            className="flex justify-center mb-4 sm:mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.4 }}
          >
            <div 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(73, 40, 132, 0.1)' }}
            >
              <WifiOff 
                size={screenSize === 'small' ? 20 : 24} 
                className="text-club-o-purple"
              />
            </div>
          </motion.div>

          {/* Icône WiFi avec animation */}
          <motion.div 
            className="flex justify-center mb-6 sm:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <motion.div
              className="relative"
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <WifiOff 
                size={screenSize === 'small' ? 72 : 96} 
                className="text-gray-400"
              />
              {/* Point orbital */}
              <motion.div 
                className="w-2 h-2 bg-club-o-orange rounded-full absolute"
                animate={{
                  x: [60, 30, -30, -60, -30, 30, 60],
                  y: [0, -30, -30, 0, 30, 30, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: '-4px',
                  marginLeft: '-4px'
                }}
              />
            </motion.div>
          </motion.div>

          {/* Titre */}
          <motion.h1 
            className="font-manrope text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            data-testid="error-title"
          >
            Problème de connexion
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="text-gray-600 text-sm sm:text-base leading-5 sm:leading-6 mb-6 sm:mb-8 max-w-xs mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            data-testid="error-description"
          >
            Impossible de se connecter à Club O. Vérifiez votre connexion internet et réessayez.
          </motion.p>

          {/* Barres de signal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <SignalBars />
          </motion.div>

          {/* État de reconnexion */}
          <motion.div 
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            data-testid="connection-status"
          >
            <div className="text-sm text-gray-500">
              <motion.span 
                className={`${isRetrying || connectionStatus.includes('Vérification') ? 'text-club-o-orange' : connectionStatus.includes('échouée') || connectionStatus.includes('Impossible') ? 'text-red-500' : 'text-gray-500'}`}
                animate={{ opacity: isRetrying || connectionStatus.includes('Vérification') ? [1, 0.5, 1] : 1 }}
                transition={{ duration: 1.5, repeat: isRetrying || connectionStatus.includes('Vérification') ? Infinity : 0 }}
              >
                ● {connectionStatus}
              </motion.span>
            </div>
            <div className="text-xs text-gray-400 mt-1">
              Dernière tentative : il y a {timeAgo}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.button 
              className={`w-full h-11 sm:h-12 rounded-xl text-white font-semibold text-sm sm:text-base transition-all duration-150 flex items-center justify-center ${
                retryCount >= maxRetries ? 'bg-gray-400 cursor-not-allowed' : 'bg-club-o-purple hover:bg-club-o-orange'
              }`}
              onClick={retryConnection}
              disabled={retryCount >= maxRetries || isRetrying}
              whileHover={{ scale: retryCount >= maxRetries || isRetrying ? 1 : 1.02 }}
              whileTap={{ scale: retryCount >= maxRetries || isRetrying ? 1 : 0.98 }}
              data-testid="retry-button"
            >
              <RotateCcw size={16} className="mr-2" />
              Réessayer
            </motion.button>

            <motion.button 
              className="w-full h-11 sm:h-12 rounded-xl font-semibold text-sm sm:text-base bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white transition-all duration-150 flex items-center justify-center"
              onClick={openSettings}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="settings-button"
            >
              <Settings size={16} className="mr-2" />
              Paramètres réseau
            </motion.button>
          </motion.div>

          {/* Footer informatif */}
          <motion.div 
            className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <div className="flex items-center justify-center text-xs text-gray-400">
              <Info size={14} className="mr-2" />
              Support disponible 24/7
            </div>
          </motion.div>
        </motion.div>

        {/* Alternatives hors-ligne */}
        <motion.div 
          className="mt-4 sm:mt-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <p className="text-white text-sm opacity-75 mb-3 sm:mb-4">
            Alternatives disponibles :
          </p>
          <div className="flex justify-center space-x-4 sm:space-x-6">
            <motion.button 
              onClick={openCache}
              className="flex items-center text-white text-sm opacity-75 hover:opacity-100 transition-opacity"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="offline-button"
            >
              <BookOpen size={14} className="mr-2" />
              Mode hors-ligne
            </motion.button>
            <motion.button 
              onClick={contactSupport}
              className="flex items-center text-white text-sm opacity-75 hover:opacity-100 transition-opacity"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="support-button"
            >
              <MessageCircle size={14} className="mr-2" />
              Nous contacter
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NetworkErrorScreen;