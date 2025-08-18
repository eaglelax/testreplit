import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { 
  Smartphone, 
  Tablet, 
  Download, 
  CheckCircle, 
  ArrowRight,
  Shield,
  Zap,
  Users
} from "lucide-react";

// PAGE 1 - Page de téléchargement
// Installation application sur smartphone/tablette
// Point d'entrée initial pour nouveaux utilisateurs
const DownloadPage = () => {
  const [, setLocation] = useLocation();
  const [deviceType, setDeviceType] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    // Détection du type d'appareil
    const userAgent = navigator.userAgent;
    if (/tablet|ipad/i.test(userAgent)) {
      setDeviceType('tablet');
    } else if (/mobile|iphone|android/i.test(userAgent)) {
      setDeviceType('mobile');
    } else {
      setDeviceType('desktop');
    }
  }, []);

  const handleDownload = () => {
    setDownloadStarted(true);
    // Simulation téléchargement
    setTimeout(() => {
      setLocation("/opening"); // → Ouverture application (PAGE 2)
    }, 3000);
  };

  const features = [
    {
      icon: Shield,
      title: "Sécurisé",
      description: "Paiements protégés Mobile Money & Visa"
    },
    {
      icon: Zap,
      title: "Instantané",
      description: "Accès immédiat à 10 familles de services"
    },
    {
      icon: Users,
      title: "Familial",
      description: "Jusqu'à 14 sous-comptes pour toute la famille"
    }
  ];

  if (downloadStarted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo Club O */}
          <motion.div
            className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-club-o-orange to-orange-600 flex items-center justify-center"
            animate={{ 
              scale: [1, 1.1, 1],
              boxShadow: [
                '0 0 20px rgba(236, 104, 31, 0.3)',
                '0 0 40px rgba(236, 104, 31, 0.6)',
                '0 0 20px rgba(236, 104, 31, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-4xl font-bold text-white">O</span>
          </motion.div>

          {/* Message téléchargement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Téléchargement en cours...
            </h2>
            <p className="text-gray-600 mb-8">
              Installation de Club O sur votre appareil
            </p>

            {/* Barre de progression */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <motion.div
                className="bg-club-o-orange h-2 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
            </div>

            <div className="flex items-center justify-center text-club-o-orange">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Installation réussie</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.header
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo Club O */}
          <motion.div
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-club-o-orange to-orange-600 flex items-center justify-center scale-150"
            whileHover={{ scale: 1.65 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-2xl font-bold text-white">O</span>
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Bienvenue dans Club O
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            L'application qui révolutionne vos achats en Côte d'Ivoire. 
            Découvrez 10 familles de services avec des économies garanties.
          </p>
        </motion.header>

        {/* Zone de téléchargement principale */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Contenu textuel */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Téléchargez Club O
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Installez l'application Club O sur votre {deviceType === 'mobile' ? 'smartphone' : deviceType === 'tablet' ? 'tablette' : 'appareil'} 
                  et accédez instantanément à tous nos services partenaires.
                </p>

                {/* Bouton de téléchargement */}
                <motion.button
                  onClick={handleDownload}
                  className="w-full lg:w-auto inline-flex items-center justify-center px-8 py-4 bg-club-o-orange text-white font-semibold rounded-xl hover:bg-opacity-90 transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="download-button"
                >
                  <Download className="w-6 h-6 mr-3" />
                  Installer l'application
                  <ArrowRight className="w-5 h-5 ml-3" />
                </motion.button>

                <p className="text-sm text-gray-500 mt-4">
                  Compatible avec tous les appareils • Gratuit • Sécurisé
                </p>
              </div>

              {/* Illustration appareil */}
              <div className="text-center">
                <motion.div
                  className="inline-flex items-center justify-center w-64 h-64 bg-gradient-to-br from-club-o-orange/10 to-orange-100 rounded-3xl"
                  animate={{ 
                    y: [0, -10, 0],
                    rotateY: [0, 5, 0, -5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  {deviceType === 'mobile' && (
                    <Smartphone className="w-32 h-32 text-club-o-orange" />
                  )}
                  {deviceType === 'tablet' && (
                    <Tablet className="w-32 h-32 text-club-o-orange" />
                  )}
                  {deviceType === 'desktop' && (
                    <Smartphone className="w-32 h-32 text-club-o-orange" />
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fonctionnalités */}
        <motion.section
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Pourquoi choisir Club O ?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
                data-testid={`feature-${index}`}
              >
                <div className="w-16 h-16 bg-club-o-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-club-o-orange" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer info */}
        <motion.footer
          className="text-center mt-16 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-gray-500">
            Club O • Application officielle • Version 1.0
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default DownloadPage;