import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import clubOLogo from '@assets/1_1755438778412.png';

interface ServiceFamily {
  id: string;
  title: string;
  description: string;
  color: string;
  savings: string;
  icon: string;
}

const ServiceFamiliesScreen: React.FC = () => {
  const [, setLocation] = useLocation();

  const serviceFamilies: ServiceFamily[] = [
    {
      id: 'restauration',
      title: 'Restauration',
      description: 'Réservez dans les meilleurs restaurants d\'Abidjan avec des tarifs préférentiels',
      color: '#E94B0D', // Pantone 7625 C
      savings: '-50%',
      icon: 'utensils'
    },
    {
      id: 'supermarche',
      title: 'Supermarché & Marché',
      description: 'Vos courses quotidiennes optimisées avec livraison et prix négociés',
      color: '#00B04F', // Pantone 361 C
      savings: '-50%',
      icon: 'shopping-cart'
    },
    {
      id: 'hebergement',
      title: 'Hôtels & Hébergement',
      description: 'Séjours premium dans les meilleurs établissements de la région',
      color: '#00A3E0', // Pantone 2995 C
      savings: '-30%',
      icon: 'bed'
    },
    {
      id: 'beaute',
      title: 'Beauté & Bien-être',
      description: 'Salons, spas et centres de bien-être avec forfaits privilégiés',
      color: '#8B5CF6', // Pantone 2572 C
      savings: '-35%',
      icon: 'spa'
    },
    {
      id: 'bynight',
      title: 'By Night',
      description: 'Bars, cafés et clubs avec réservations VIP et tarifs négociés',
      color: '#003F7F', // Pantone 2746 C
      savings: '-35%',
      icon: 'cocktail'
    },
    {
      id: 'construction',
      title: 'Construction & Matériaux',
      description: 'Matériaux de construction et services BTP avec tarifs professionnels',
      color: '#FF8C00', // Pantone 1375 C
      savings: '-20%',
      icon: 'hammer'
    },
    {
      id: 'automobile',
      title: 'Automobile',
      description: 'Pièces détachées, entretien et services automobiles à prix négociés',
      color: '#6C757D', // Pantone 430 C
      savings: '-25%',
      icon: 'car'
    },
    {
      id: 'electromenager',
      title: 'Électroménager',
      description: 'Appareils électroménagers neufs et reconditionnés avec garantie',
      color: '#5A7C8A', // Pantone 7546 C
      savings: '-30%',
      icon: 'plug'
    },
    {
      id: 'mode',
      title: 'Mode & Vêtements',
      description: 'Collections tendance et basiques mode avec personal shopping',
      color: '#E91E63', // Pantone 213 C
      savings: '-40%',
      icon: 'tshirt'
    },
    {
      id: 'events',
      title: 'Events & Cinéma',
      description: 'Spectacles, concerts et séances cinéma avec billets préférentiels',
      color: '#FFC107', // Pantone 1235 C
      savings: '-25%',
      icon: 'calendar-alt'
    }
  ];

  const handleSimulatorClick = () => {
    setLocation('/simulateur');
  };

  const handleJoinClub = () => {
    setLocation('/profile/setup-particulier');
  };

  const handleServiceClick = (serviceId: string) => {
    console.log(`Service sélectionné: ${serviceId}`);
    // Navigation future vers les pages spécifiques des services
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <motion.header 
        className="sticky top-0 bg-white z-20 border-b border-gray-100"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="px-4 py-4 max-w-sm mx-auto sm:max-w-md md:max-w-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={clubOLogo}
                alt="Club O"
                className="w-24 h-24 object-contain scale-150"
              />
            </div>
            {/* Progress indicator */}
            <div className="flex space-x-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#EC681F' }}></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="px-4 py-6 max-w-sm mx-auto sm:max-w-md md:max-w-lg lg:max-w-2xl">
        {/* Title Section */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="font-bold text-2xl text-gray-900 mb-3">
            Découvrez nos services
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            10 familles de services pour répondre à tous vos besoins quotidiens
          </p>
        </motion.div>

        {/* Simulator Preview */}
        <motion.div 
          className="bg-gradient-to-r from-purple-50 to-orange-50 rounded-2xl p-6 mb-8 border border-purple-100"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="text-center">
            <div className="mb-4">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <svg className="w-12 h-12 mx-auto" fill="currentColor" style={{ color: '#EC681F' }} viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </motion.div>
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              Simulateur d'économies
            </h3>
            <motion.div 
              className="mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.span 
                className="text-3xl font-bold"
                style={{ color: '#EC681F' }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                50%
              </motion.span>
              <p className="text-gray-600 text-sm">d'économies moyennes</p>
            </motion.div>
            <button 
              onClick={handleSimulatorClick}
              className="text-white px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-all transform hover:scale-105"
              style={{ backgroundColor: '#EC681F' }}
              data-testid="button-simulator"
            >
              Calculer mes économies
            </button>
          </div>
        </motion.div>

        {/* Service Families Grid */}
        <div className="mb-8">
          <motion.h2 
            className="font-semibold text-xl text-gray-900 mb-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Nos familles de services
          </motion.h2>
          
          {/* Grid Container */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {serviceFamilies.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-white rounded-2xl p-4 border-2 shadow-sm relative cursor-pointer transition-all duration-200 hover:shadow-md transform hover:scale-105"
                style={{ borderColor: service.color }}
                onClick={() => handleServiceClick(service.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`service-card-${service.id}`}
              >
                <div className="absolute top-2 right-2">
                  <motion.span 
                    className="text-white text-xs font-medium px-2 py-1 rounded-full"
                    style={{ backgroundColor: '#EC681F' }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {service.savings}
                  </motion.span>
                </div>
                <div className="mb-3">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: service.color }}
                  >
                    <i className={`fas fa-${service.icon} text-sm`}></i>
                  </div>
                </div>
                <h3 className="font-medium text-gray-900 text-sm mb-1 leading-tight">{service.title}</h3>
                <p className="text-gray-500 text-xs leading-tight">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.button 
            onClick={handleJoinClub}
            className="text-white px-8 py-4 rounded-2xl text-lg font-bold flex items-center justify-center space-x-3 mx-auto shadow-xl hover:shadow-2xl transition-all duration-300"
            style={{ 
              background: 'linear-gradient(135deg, #492884, #5D3A9A)',
              boxShadow: '0 10px 25px rgba(73, 40, 132, 0.4)'
            }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            data-testid="button-join-club"
          >
            <span>Rejoindre le Club</span>
            <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <ArrowRightIcon className="w-4 h-4" />
            </div>
          </motion.button>
          <p className="text-center text-gray-500 text-sm mt-4">
            Plus de 50 000 membres nous font déjà confiance
          </p>
        </motion.div>
      </main>

      {/* FontAwesome CSS */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
    </div>
  );
};

export default ServiceFamiliesScreen;