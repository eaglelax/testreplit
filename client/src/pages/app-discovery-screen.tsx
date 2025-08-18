import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { FireIcon } from '@heroicons/react/24/solid';
import clubOLogo from '@assets/LOGO O 2025_Plan de travail 1 copie copy 12_1755442663888.png';

const AppDiscoveryScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes en secondes
  const [showModal, setShowModal] = useState(false);

  // Timer de 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowModal(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (timeLeft / 600) * 100;

  const handleSignupModal = () => {
    setShowModal(true);
  };

  const handleSignup = () => {
    setLocation('/auth/register');
  };

  const handleContinueDiscovery = () => {
    setShowModal(false);
  };

  const handleProfileChoice = () => {
    setLocation('/onboarding/profile-type');
  };

  const handleExploreServices = () => {
    // Navigation libre limitée - cycle à travers les services accessibles
    console.log('Exploration services avancée');
  };

  const services = [
    {
      id: 'restauration',
      name: 'Restauration',
      partners: 145,
      discount: '-50%',
      color: '#E94B0D',
      icon: 'utensils',
      accessible: true,
      items: [
        { name: 'Restaurant Premium', discount: '35% off' },
        { name: 'Fast Food Chain', discount: '45% off' }
      ]
    },
    {
      id: 'supermarche',
      name: 'Supermarché & Marché',
      partners: 89,
      discount: '-50%',
      color: '#00B04F',
      icon: 'shopping-cart',
      accessible: true,
      items: [
        { name: 'Grande surface', discount: '40% off' },
        { name: 'Marché local', discount: '35% off' }
      ]
    },
    {
      id: 'hebergement',
      name: 'Hôtels & Hébergement',
      partners: 67,
      discount: '-30%',
      color: '#00A3E0',
      icon: 'bed',
      accessible: true,
      items: [
        { name: 'Hôtel 4 étoiles', discount: '25% off' }
      ]
    },
    {
      id: 'beaute',
      name: 'Beauté & Bien-être',
      partners: 54,
      discount: '-35%',
      color: '#8B5CF6',
      icon: 'spa',
      accessible: false,
      items: [
        { name: 'Salon premium', discount: '30% off' },
        { name: 'Spa wellness', discount: '40% off' }
      ]
    },
    {
      id: 'bynight',
      name: 'By Night',
      partners: 43,
      discount: '-35%',
      color: '#003F7F',
      icon: 'cocktail',
      accessible: false,
      items: [
        { name: 'Club VIP', discount: '30% off' },
        { name: 'Bar lounge', discount: '25% off' }
      ]
    },
    {
      id: 'construction',
      name: 'Construction & Matériaux',
      partners: 78,
      discount: '-20%',
      color: '#FF8C00',
      icon: 'hammer',
      accessible: false,
      items: [
        { name: 'Matériaux BTP', discount: '15% off' },
        { name: 'Outillage pro', discount: '25% off' }
      ]
    },
    {
      id: 'automobile',
      name: 'Automobile',
      partners: 92,
      discount: '-25%',
      color: '#6C757D',
      icon: 'car',
      accessible: false,
      items: [
        { name: 'Garage certifié', discount: '20% off' },
        { name: 'Pièces détachées', discount: '30% off' }
      ]
    },
    {
      id: 'electromenager',
      name: 'Électroménager',
      partners: 65,
      discount: '-30%',
      color: '#5A7C8A',
      icon: 'plug',
      accessible: false,
      items: [
        { name: 'Appareils neufs', discount: '25% off' },
        { name: 'Reconditionnés', discount: '35% off' }
      ]
    },
    {
      id: 'mode',
      name: 'Mode & Vêtements',
      partners: 87,
      discount: '-40%',
      color: '#E91E63',
      icon: 'tshirt',
      accessible: false,
      items: [
        { name: 'Collections tendance', discount: '35% off' },
        { name: 'Personal shopping', discount: '45% off' }
      ]
    },
    {
      id: 'events',
      name: 'Events & Cinéma',
      partners: 56,
      discount: '-25%',
      color: '#FFC107',
      icon: 'calendar-alt',
      accessible: false,
      items: [
        { name: 'Spectacles', discount: '20% off' },
        { name: 'Cinéma premium', discount: '30% off' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Banner Sticky Mode Découverte */}
      <motion.div 
        className="sticky top-0 z-50 shadow-lg"
        style={{ background: 'linear-gradient(135deg, #492884, #5D3A9A)' }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-white px-4 py-3">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center space-x-2">
              <InformationCircleIcon className="w-5 h-5" />
              <span className="font-medium text-sm">Mode Découverte</span>
            </div>
            <button 
              onClick={handleSignupModal}
              className="text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-150 transform hover:scale-105"
              style={{ backgroundColor: '#EC681F' }}
              data-testid="button-banner-join"
            >
              Rejoindre
            </button>
          </div>
        </div>
      </motion.div>
      {/* Timer Progress - Design moderne */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="max-w-md mx-auto">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Titre et temps en forme de badge moderne */}
            <div className="flex items-center justify-center mb-3">
              <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-2xl flex items-center gap-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Temps de découverte</span>
                </div>
                <div className="bg-white bg-opacity-20 rounded-xl px-3 py-1">
                  <span className="font-mono text-lg font-bold" data-testid="timer-display">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        
        {/* Header */}
        <motion.div 
          className="text-center max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <img 
              src={clubOLogo}
              alt="Club O"
              className="w-full h-full object-contain scale-150"
            />
          </div>
          <h1 className="font-bold text-2xl mb-2 text-[#ec691d]">Découvrez nos services</h1>
          <p className="text-gray-600 text-sm leading-relaxed">Aperçu gratuit - Inscrivez-vous pour débloquer tout</p>
        </motion.div>

        {/* Services Preview Grid */}
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-2 gap-3">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className={`bg-white rounded-xl shadow-sm border p-3 relative overflow-hidden ${
                  service.accessible ? 'border-gray-100' : 'border-gray-200 opacity-75'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                data-testid={`service-preview-${service.id}`}
              >
              {/* Badge "Premium requis" pour les services verrouillés */}
              {!service.accessible && (
                <div className="absolute top-1 left-1 text-white text-xs px-1.5 py-0.5 rounded text-xs z-10" style={{ backgroundColor: '#EC681F' }}>
                  Premium
                </div>
              )}
              
              <div className={`${!service.accessible ? '' : ''}`}>
                <div className="text-center mb-2">
                  <div 
                    className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: service.color }}
                  >
                    <i className={`fas fa-${service.icon} text-sm text-white`}></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight">{service.name}</h3>
                  <p className="text-xs text-gray-500">{service.partners} partenaires</p>
                  <div 
                    className="inline-block text-white text-xs font-semibold px-2 py-1 rounded-lg mt-1"
                    style={{ backgroundColor: '#EC681F' }}
                  >
                    {service.discount}
                  </div>
                </div>
                
                <div className="space-y-1">
                  {service.items.slice(0, 1).map((item, itemIndex) => (
                    <div 
                      key={itemIndex}
                      className={`text-center p-2 bg-gray-50 rounded-lg cursor-pointer transition-all ${
                        service.accessible 
                          ? 'hover:bg-gray-100' 
                          : ''
                      }`}
                      onClick={service.accessible ? () => {} : handleSignupModal}
                      data-testid={`service-item-${service.id}-${itemIndex}`}
                    >
                      <span className={`text-xs ${service.accessible ? 'text-gray-700' : 'text-gray-400'} block`}>
                        {item.name}
                      </span>
                      <span className={`text-xs ${service.accessible ? 'text-gray-600' : 'text-gray-400'} font-medium`}>
                        {item.discount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Overlay pour les services verrouillés */}
              {!service.accessible && (
                <div 
                  className="absolute inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm rounded-xl flex items-center justify-center cursor-pointer"
                  onClick={handleSignupModal}
                >
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-2 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-xs text-white font-medium mb-1">{service.name}</p>
                    <p className="text-xs text-gray-200">Cliquer pour débloquer</p>
                  </div>
                </div>
              )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Options de découverte et navigation */}
        <motion.div 
          className="max-w-md mx-auto pt-6 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {/* Explorer les services (navigation libre limitée) */}
          <motion.button 
            onClick={handleExploreServices}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-xl transition-all duration-150 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-explore-services"
          >
            <i className="fas fa-compass text-gray-600"></i>
            <span>Découvrir les services</span>
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">Exploration libre</span>
          </motion.button>

          {/* Choix profil utilisateur */}
          <motion.button 
            onClick={handleProfileChoice}
            className="w-full text-white font-semibold py-3 px-6 rounded-xl transition-all duration-150 flex items-center justify-center space-x-2"
            style={{ backgroundColor: '#EC681F' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-profile-choice"
          >
            <i className="fas fa-user-circle text-white"></i>
            <span>Choisir mon profil</span>
          </motion.button>

          {/* Inscription principale */}
          <motion.button 
            onClick={handleSignupModal}
            className="w-full text-white font-semibold py-4 px-6 rounded-xl transition-all duration-150 transform hover:scale-105"
            style={{ 
              background: 'linear-gradient(135deg, #492884, #5D3A9A)',
              boxShadow: '0 10px 25px rgba(73, 40, 132, 0.4)'
            }}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            data-testid="button-main-cta"
          >
            Débloquer tous les avantages
          </motion.button>

          <div className="text-center space-y-2">
            <p className="text-xs text-gray-500">
              Plus de {services.reduce((total, service) => total + service.partners, 0)} partenaires vous attendent
            </p>
            <p className="text-xs text-orange-600 font-medium">
              Exploration avant engagement • Abonné potentiel
            </p>
          </div>
        </motion.div>

      </div>
      {/* Modal d'inscription */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="signup-modal"
          >
            <motion.div 
              className="bg-white rounded-2xl max-w-sm w-full p-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center">
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#EC681F' }}
                >
                  <FireIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Accès Premium Requis</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Inscrivez-vous pour débloquer tous les avantages Club O et économiser jusqu'à 50%
                </p>
                
                <div className="space-y-3">
                  <button 
                    onClick={handleSignup}
                    className="w-full text-white font-semibold py-3 px-6 rounded-xl transition-all duration-150"
                    style={{ 
                      background: 'linear-gradient(135deg, #492884, #5D3A9A)'
                    }}
                    data-testid="button-signup-now"
                  >
                    S'inscrire maintenant
                  </button>
                  <button 
                    onClick={handleProfileChoice}
                    className="w-full text-white font-medium py-3 px-6 rounded-xl transition-all duration-150"
                    style={{ backgroundColor: '#EC681F' }}
                    data-testid="button-choose-profile"
                  >
                    Choisir mon profil d'abord
                  </button>
                  <button 
                    onClick={handleContinueDiscovery}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-xl transition-all duration-150"
                    data-testid="button-continue-discovery"
                  >
                    Continuer l'exploration libre
                  </button>
                </div>
                <p className="text-center text-xs text-gray-500 mt-4">
                  Exploration avant engagement • Navigation libre limitée
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* FontAwesome CSS */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
    </div>
  );
};

export default AppDiscoveryScreen;