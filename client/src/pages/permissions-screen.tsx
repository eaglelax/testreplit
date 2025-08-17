import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Bell, Camera, MapPin, CheckCircle, Shield, Settings, FolderOpen } from "lucide-react";

interface Permission {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  iconColor: string;
  bgColor: string;
  status: 'recommended' | 'optional';
  benefits: string[];
  enabled: boolean;
}

const PermissionsScreen = () => {
  const [screenSize, setScreenSize] = useState('large');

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

  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Recevez des alertes pour vos économies et nouvelles offres',
      icon: Bell,
      iconColor: '#492884',
      bgColor: 'rgba(73, 40, 132, 0.1)',
      status: 'recommended',
      benefits: [
        'Offres exclusives en temps réel',
        'Alertes d\'économies personnalisées'
      ],
      enabled: true
    },
    {
      id: 'camera',
      title: 'Appareil Photo',
      description: 'Scanner les QR codes et prendre des photos de produits',
      icon: Camera,
      iconColor: '#EC681F',
      bgColor: 'rgba(236, 104, 31, 0.1)',
      status: 'optional',
      benefits: [
        'Scanner rapide des QR codes',
        'Identification de produits par IA'
      ],
      enabled: false
    },
    {
      id: 'location',
      title: 'Localisation',
      description: 'Trouver les meilleures offres près de vous',
      icon: MapPin,
      iconColor: '#492884',
      bgColor: 'rgba(73, 40, 132, 0.1)',
      status: 'recommended',
      benefits: [
        'Offres géolocalisées',
        'Navigation vers les partenaires'
      ],
      enabled: true
    },
    {
      id: 'storage',
      title: 'Stockage',
      description: 'Sauvegarder vos reçus, télécharger des bons d\'achat et conserver vos documents Club O hors ligne',
      icon: FolderOpen,
      iconColor: '#EC681F',
      bgColor: 'rgba(236, 104, 31, 0.1)',
      status: 'optional',
      benefits: [
        'Sauvegarde automatique des reçus',
        'Téléchargement des bons d\'achat',
        'Accès hors ligne aux documents'
      ],
      enabled: false
    }
  ]);

  const togglePermission = (id: string) => {
    setPermissions(prev => prev.map(perm => 
      perm.id === id ? { ...perm, enabled: !perm.enabled } : perm
    ));
  };

  const continueWithPermissions = () => {
    console.log('Permissions configurées:', permissions.filter(p => p.enabled));
    // Ici, on pourrait naviguer vers la page suivante
  };

  const skipPermissions = () => {
    console.log('Permissions ignorées - utilisation des paramètres par défaut');
    // Navigation vers la page suivante avec paramètres par défaut
  };

  return (
    <div 
      className="min-h-screen pb-32 sm:pb-24" 
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
      data-testid="permissions-container"
    >
      {/* Safe Area Header */}
      <motion.div 
        className="px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-4 sm:pb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Club O Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <motion.div 
            className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full mb-3 sm:mb-4"
            style={{ background: 'rgba(73, 40, 132, 0.1)' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.4 }}
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 8, 
                ease: "linear", 
                repeat: Infinity 
              }}
            >
              <Settings 
                size={screenSize === 'small' ? 24 : 32} 
                className="text-club-o-purple"
              />
            </motion.div>
          </motion.div>
          
          <motion.h1 
            className="font-manrope font-bold text-xl sm:text-2xl md:text-3xl text-white mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            data-testid="permissions-title"
          >
            Autorisations
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-sm sm:text-base max-w-md mx-auto px-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            data-testid="permissions-description"
          >
            Accordez les permissions nécessaires pour une expérience Club O optimale
          </motion.p>
        </div>
      </motion.div>

      {/* Permissions List */}
      <motion.div 
        className="px-4 sm:px-6 md:px-8 space-y-3 sm:space-y-4 max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {permissions.map((permission, index) => (
          <motion.div
            key={permission.id}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-150"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            data-testid={`permission-card-${permission.id}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4 flex-1">
                <div 
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: permission.bgColor }}
                >
                  <permission.icon 
                    size={screenSize === 'small' ? 16 : screenSize === 'medium' ? 18 : 20}
                    style={{ color: permission.iconColor }}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-1">
                    {permission.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {permission.description}
                  </p>
                  <div className="flex items-center mt-2">
                    <motion.div 
                      className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mr-2 bg-club-o-orange"
                      animate={{ opacity: [1, 0.6, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span 
                      className={`text-xs sm:text-sm font-medium ${
                        permission.status === 'recommended' ? 'text-club-o-purple' : 'text-club-o-orange'
                      }`}
                    >
                      {permission.status === 'recommended' ? 'Recommandé' : 'Optionnel'}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Toggle Switch */}
              <motion.div
                className={`w-12 h-6 sm:w-14 sm:h-7 rounded-full cursor-pointer relative transition-all duration-300 ${
                  permission.enabled ? 'bg-club-o-purple' : 'bg-gray-300'
                }`}
                onClick={() => togglePermission(permission.id)}
                whileTap={{ scale: 0.95 }}
                data-testid={`toggle-${permission.id}`}
              >
                <motion.div
                  className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full absolute top-0.5 shadow-md"
                  animate={{
                    x: permission.enabled ? (screenSize === 'small' ? 24 : 28) : 2
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </motion.div>
            </div>
            
            {/* Benefits */}
            <motion.div 
              className="mt-3 sm:mt-4 pl-10 sm:pl-12 space-y-1.5 sm:space-y-2"
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              {permission.benefits.map((benefit, benefitIndex) => (
                <div key={benefitIndex} className="flex items-center space-x-2">
                  <CheckCircle size={12} className="text-club-o-purple" />
                  <span className="text-gray-600 text-xs sm:text-sm">{benefit}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Privacy Info */}
      <motion.div 
        className="max-w-lg mx-auto mt-6 sm:mt-8 mx-4 sm:mx-6 md:mx-8 p-3 sm:p-4 rounded-2xl"
        style={{ background: 'rgba(255, 255, 255, 0.05)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        data-testid="privacy-info"
      >
        <div className="flex items-start space-x-3">
          <Shield size={20} className="text-club-o-purple mt-0.5" />
          <div>
            <h4 className="text-white font-semibold text-sm sm:text-base mb-1">
              Vos données sont protégées
            </h4>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              Club O respecte votre vie privée. Ces permissions sont utilisées uniquement pour améliorer votre expérience et peuvent être modifiées à tout moment dans les paramètres.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Sticky Footer */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 px-4 sm:px-6 md:px-8 pb-6 sm:pb-8 pt-6"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(28, 22, 54, 0.9) 95%)"
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="max-w-lg mx-auto space-y-3">
          <motion.button
            className="w-full h-11 sm:h-12 bg-club-o-purple hover:bg-club-o-orange text-white rounded-xl font-semibold text-sm sm:text-base transition-all duration-150"
            onClick={continueWithPermissions}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="continue-button"
          >
            Continuer avec les permissions sélectionnées
          </motion.button>
          
          <motion.button
            className="w-full h-11 sm:h-12 border-2 border-club-o-purple text-club-o-purple bg-transparent hover:bg-club-o-purple hover:text-white rounded-xl font-semibold text-sm sm:text-base transition-all duration-150"
            onClick={skipPermissions}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="skip-button"
          >
            Utiliser les paramètres par défaut
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default PermissionsScreen;