import { motion } from "framer-motion";
import { BellIcon, CheckCircleIcon } from "@heroicons/react/24/solid";

const NotificationPermissionScreen = () => {
  const handleActivateNotifications = () => {
    // Demander la permission de notification
    if ('Notification' in window) {
      Notification.requestPermission().then((permission) => {
        console.log('Notification permission:', permission);
        // Rediriger ou continuer le flow
      });
    }
  };

  const handleMaybeLater = () => {
    console.log('Notifications declined for now');
    // Continuer sans notifications
  };

  const benefits = [
    {
      title: "Offres exclusives",
      description: "personnalisées selon vos préférences"
    },
    {
      title: "Suivi commandes",
      description: "en temps réel avec notifications de livraison"
    },
    {
      title: "Rappels intelligents",
      description: "pour vos réservations et événements"
    },
    {
      title: "Alertes économies",
      description: "quand de nouvelles réductions sont disponibles"
    }
  ];

  return (
    <div className="bg-club-o-bg min-h-screen flex items-center justify-center font-inter p-4" data-testid="notification-permission-screen">
      
      {/* Main Container */}
      <div className="w-full max-w-md mx-auto">
        
        {/* Modal Card */}
        <motion.div 
          className="bg-white rounded-3xl shadow-premium border-2 border-gray-100 p-8"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <motion.div 
              className="bg-orange-50 rounded-full p-4"
              animate={{
                scale: [1, 1.02, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <BellIcon className="w-16 h-16 md:w-14 md:h-14 text-club-o-orange" />
            </motion.div>
          </div>

          {/* Title */}
          <motion.h2 
            className="font-manrope font-bold text-2xl text-gray-900 text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Restez informé avec Club O
          </motion.h2>

          {/* Description */}
          <motion.p 
            className="font-inter text-gray-600 text-center mb-6 leading-relaxed max-w-sm mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Recevez des notifications personnalisées pour ne manquer aucune offre et gérer vos commandes en temps réel.
          </motion.p>

          {/* Benefits */}
          <motion.div 
            className="space-y-3 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3 transition-transform duration-150 hover:translate-x-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <CheckCircleIcon className="w-5 h-5 text-club-o-purple mt-0.5 flex-shrink-0" />
                <span className="font-inter text-sm text-gray-700">
                  <strong className="text-club-o-purple">{benefit.title}</strong> {benefit.description}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            {/* Primary Button */}
            <motion.button
              onClick={handleActivateNotifications}
              className="w-full bg-club-o-purple text-white font-inter font-semibold py-4 px-6 rounded-xl h-12 flex items-center justify-center space-x-2 transition-all duration-150 hover:bg-club-o-orange"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="activate-notifications-button"
            >
              <BellIcon className="w-5 h-5" />
              <span>Activer les notifications</span>
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              onClick={handleMaybeLater}
              className="w-full bg-transparent border-2 border-club-o-purple text-club-o-purple font-inter font-semibold py-4 px-6 rounded-xl h-12 flex items-center justify-center transition-all duration-150 hover:bg-club-o-purple hover:text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="maybe-later-button"
            >
              <span>Peut-être plus tard</span>
            </motion.button>
          </motion.div>

          {/* Privacy Note */}
          <motion.p 
            className="font-inter text-xs text-gray-500 text-center mt-6 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            Vous pouvez modifier vos préférences de notifications à tout moment dans les paramètres de l'application.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default NotificationPermissionScreen;