import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  InformationCircleIcon,
  HeartIcon,
  HomeIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import { FireIcon } from '@heroicons/react/24/solid';

const AppDiscoveryScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes en secondes
  const [showModal, setShowModal] = useState(false);

  // Timer de 5 minutes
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

  const progressPercentage = (timeLeft / 300) * 100;

  const handleSignupModal = () => {
    setShowModal(true);
  };

  const handleSignup = () => {
    setLocation('/auth/register');
  };

  const handleContinueDiscovery = () => {
    setShowModal(false);
  };

  const services = [
    {
      id: 'restauration',
      name: 'Restauration',
      partners: 145,
      discount: '-35%',
      color: 'bg-red-500',
      icon: HeartIcon,
      items: [
        { name: 'Restaurant Premium', discount: '25% off' },
        { name: 'Fast Food Chain', discount: '40% off' }
      ]
    },
    {
      id: 'hebergement',
      name: 'Hébergement',
      partners: 89,
      discount: '-25%',
      color: 'bg-blue-400',
      icon: HomeIcon,
      items: [
        { name: 'Hôtel 4 étoiles', discount: '20% off' }
      ]
    },
    {
      id: 'supermarche',
      name: 'Supermarché',
      partners: 67,
      discount: '-15%',
      color: 'bg-green-500',
      icon: ShoppingCartIcon,
      items: [
        { name: 'Grande surface', discount: '12% off' }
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

      {/* Timer Progress */}
      <div className="bg-gray-50 px-4 py-2">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Temps restant</span>
            <span data-testid="timer-display">{formatTime(timeLeft)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1">
            <motion.div 
              className="h-1 rounded-full transition-all duration-1000"
              style={{ 
                backgroundColor: '#EC681F',
                width: `${progressPercentage}%`
              }}
              animate={{ width: `${progressPercentage}%` }}
            />
          </div>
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
          <div className="relative w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
               style={{ backgroundColor: '#492884' }}>
            <span className="text-white font-bold text-lg">O</span>
            <div 
              className="absolute w-3 h-3 rounded-full transform translate-x-6 -translate-y-6"
              style={{ backgroundColor: '#EC681F' }}
            />
          </div>
          <h1 className="font-bold text-2xl text-gray-900 mb-2">Découvrez Club O</h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Explorez nos services premium et découvrez les économies qui vous attendent
          </p>
        </motion.div>

        {/* Services Preview Grid */}
        <div className="max-w-md mx-auto space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              data-testid={`service-preview-${service.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${service.color} rounded-xl flex items-center justify-center`}>
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                    <p className="text-xs text-gray-500">{service.partners} partenaires</p>
                  </div>
                </div>
                <div 
                  className="text-white text-xs font-semibold px-2 py-1 rounded-lg"
                  style={{ backgroundColor: '#EC681F' }}
                >
                  {service.discount}
                </div>
              </div>
              
              <div className="space-y-2">
                {service.items.map((item, itemIndex) => (
                  <div 
                    key={itemIndex}
                    className="flex items-center justify-between p-2 bg-gray-50 rounded-lg cursor-pointer blur-sm transition-all hover:blur-none"
                    onClick={handleSignupModal}
                    data-testid={`service-item-${service.id}-${itemIndex}`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gray-300 rounded"></div>
                      <span className="text-sm text-gray-400">{item.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">{item.discount}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Principal */}
        <motion.div 
          className="max-w-md mx-auto pt-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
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
          <p className="text-center text-xs text-gray-500 mt-2">
            Plus de 500 partenaires vous attendent
          </p>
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
                    onClick={handleContinueDiscovery}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-xl transition-all duration-150"
                    data-testid="button-continue-discovery"
                  >
                    Continuer la découverte
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AppDiscoveryScreen;