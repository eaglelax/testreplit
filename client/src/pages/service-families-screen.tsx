import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import clubOLogo from '@assets/LOGO O OFFICIEL_1755412268066.png';

interface ServiceFamily {
  id: string;
  title: string;
  description: string;
  color: string;
  savings: string;
  icon: string;
  partners: number;
  detailedDescription: string;
}

const ServiceFamiliesScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [dynamicSavings, setDynamicSavings] = useState({
    monthly: 125000,
    yearly: 2800000,
    percentage: 42,
    totalPartners: 3891
  });

  const serviceFamilies: ServiceFamily[] = [
    {
      id: 'restauration',
      title: 'Restauration',
      description: 'Réservez dans les meilleurs restaurants d\'Abidjan avec des tarifs préférentiels',
      color: '#E94B0D', // Pantone 7625 C
      savings: '-50%',
      icon: 'utensils',
      partners: 1234,
      detailedDescription: 'Restaurants, maquis, brasseries et services de livraison'
    },
    {
      id: 'supermarche',
      title: 'Supermarché & Marché',
      description: 'Vos courses quotidiennes optimisées avec livraison et prix négociés',
      color: '#00B04F', // Pantone 361 C
      savings: '-35%',
      icon: 'shopping-cart',
      partners: 567,
      detailedDescription: 'Courses, produits frais et livraison à domicile'
    },
    {
      id: 'hebergement',
      title: 'Hébergement',
      description: 'Séjours premium dans les meilleurs établissements de la région',
      color: '#00A3E0', // Pantone 2995 C
      savings: '-45%',
      icon: 'bed',
      partners: 289,
      detailedDescription: 'Hôtels, résidences et locations courte durée'
    },
    {
      id: 'beaute',
      title: 'Bien-être',
      description: 'Salons, spas et centres de bien-être avec forfaits privilégiés',
      color: '#8B5CF6', // Pantone 2572 C
      savings: '-45%',
      icon: 'spa',
      partners: 123,
      detailedDescription: 'Spa, fitness, soins et détente'
    },
    {
      id: 'bynight',
      title: 'By Night',
      description: 'Bars, cafés et clubs avec réservations VIP et tarifs négociés',
      color: '#003F7F', // Pantone 2746 C
      savings: '-40%',
      icon: 'cocktail',
      partners: 156,
      detailedDescription: 'Bars, boîtes de nuit et divertissement nocturne'
    },
    {
      id: 'construction',
      title: 'Construction',
      description: 'Matériaux de construction et services BTP avec tarifs professionnels',
      color: '#FF8C00', // Pantone 1375 C
      savings: '-25%',
      icon: 'hammer',
      partners: 345,
      detailedDescription: 'Matériaux, outils et services BTP'
    },
    {
      id: 'automobile',
      title: 'Automobile',
      description: 'Pièces détachées, entretien et services automobiles à prix négociés',
      color: '#6C757D', // Pantone 430 C
      savings: '-35%',
      icon: 'car',
      partners: 234,
      detailedDescription: 'Entretien, pièces détachées et carburant'
    },
    {
      id: 'electromenager',
      title: 'Électroménager',
      description: 'Appareils électroménagers neufs et reconditionnés avec garantie',
      color: '#5A7C8A', // Pantone 7546 C
      savings: '-40%',
      icon: 'plug',
      partners: 167,
      detailedDescription: 'Appareils électriques et réparation'
    },
    {
      id: 'mode',
      title: 'Vêtement',
      description: 'Collections tendance et basiques mode avec personal shopping',
      color: '#E91E63', // Pantone 213 C
      savings: '-55%',
      icon: 'tshirt',
      partners: 678,
      detailedDescription: 'Mode, accessoires et couture'
    },
    {
      id: 'events',
      title: 'Events & Cinéma',
      description: 'Spectacles, concerts et séances cinéma avec billets préférentiels',
      color: '#FFC107', // Pantone 1235 C
      savings: '-30%',
      icon: 'calendar-alt',
      partners: 98,
      detailedDescription: 'Événements, spectacles et salles de cinéma'
    }
  ];

  const handleSimulatorClick = () => {
    setLocation('/simulateur');
  };

  const handleJoinClub = () => {
    setLocation('/profile/setup-particulier');
  };

  const handleExploreApp = () => {
    setLocation('/onboarding/discovery');
  };

  const handleServiceClick = (serviceId: string) => {
    console.log(`Service sélectionné: ${serviceId}`);
    // Navigation future vers les pages spécifiques des services
  };

  // Simulation de mise à jour des économies basée sur les prix du marché
  const updateMarketBasedSavings = () => {
    // Simulation de fluctuations basées sur les prix du marché
    const marketVariation = (Math.random() - 0.5) * 0.2; // ±10% de variation
    const baseMonthly = 125000;
    const newMonthly = Math.round(baseMonthly * (1 + marketVariation));
    
    setDynamicSavings(prev => ({
      monthly: newMonthly,
      yearly: newMonthly * 12,
      percentage: Math.round(42 + (marketVariation * 10)), // Variation du pourcentage
      totalPartners: prev.totalPartners + Math.floor(Math.random() * 5) // Nouveaux partenaires
    }));
  };

  // Calcul des économies basé sur les services sélectionnés
  const calculateSavingsFromServices = () => {
    const totalSavings = serviceFamilies.reduce((total, service) => {
      const savingPercent = parseInt(service.savings.replace('-', '').replace('%', ''));
      const averageSpending = service.partners * 50; // Estimation de dépense moyenne par partenaire
      return total + (averageSpending * savingPercent / 100);
    }, 0);
    
    return Math.round(totalSavings);
  };

  // Mise à jour automatique des économies
  useEffect(() => {
    // Mise à jour initiale basée sur les services
    const calculatedSavings = calculateSavingsFromServices();
    setDynamicSavings(prev => ({
      ...prev,
      monthly: calculatedSavings,
      yearly: calculatedSavings * 12
    }));

    // Mise à jour périodique pour simuler les fluctuations du marché
    const interval = setInterval(() => {
      updateMarketBasedSavings();
    }, 5000); // Mise à jour toutes les 5 secondes

    return () => clearInterval(interval);
  }, []); // Enlever serviceFamilies des dépendances pour éviter la boucle

  return (
    <div className="bg-white min-h-screen">
      {/* Header enrichi */}
      <motion.header 
        className="sticky top-0 bg-white z-20 border-b border-gray-100 shadow-sm"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="px-4 py-4 max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={clubOLogo}
                alt="Club O"
                className="w-24 h-24 object-contain scale-150 mt-[-26px] mb-[-26px] ml-[15px] mr-[15px]"
              />
            </div>
            
            {/* Simulateur preview */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="bg-gray-50 rounded-xl px-4 py-2">
                <div className="text-xs text-gray-500 mb-1">Économies potentielles</div>
                <motion.div 
                  className="font-bold text-lg"
                  style={{ color: '#EC681F' }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  key={dynamicSavings.monthly} // Force re-render on change
                >
                  {dynamicSavings.monthly.toLocaleString()} FCFA/mois
                </motion.div>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <button 
                  onClick={handleSimulatorClick}
                  className="text-white px-4 py-2 rounded-lg font-medium text-sm hover:scale-105 transition-transform"
                  style={{ backgroundColor: '#EC681F' }}
                >
                  Simuler
                </button>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Accès limité</span>
              </div>
            </div>
            
            {/* Progress indicator mobile */}
            <div className="flex md:hidden space-x-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#EC681F' }}></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </motion.header>
      {/* Main Content */}
      <main className="px-4 py-6 max-w-sm mx-auto sm:max-w-md md:max-w-lg lg:max-w-2xl">
        {/* Title Section enrichi */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="font-bold text-3xl md:text-4xl mb-4" style={{ color: '#492884' }}>
            10 Familles de Services
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez l'écosystème complet Club O et les économies extraordinaires qui vous attendent dans chaque famille de services.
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
            <h3 className="font-semibold text-lg text-gray-900 mb-2">Économies potentielles</h3>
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
                key={dynamicSavings.monthly} // Force re-render on change
              >{dynamicSavings.monthly.toLocaleString()} FCFA/mois</motion.span>
              <p className="text-gray-600 text-sm">d'économies moyennes</p>
            </motion.div>
            <div className="flex flex-col items-center space-y-2">
              <button 
                onClick={handleSimulatorClick}
                className="text-white px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-all transform hover:scale-105"
                style={{ backgroundColor: '#EC681F' }}
                data-testid="button-simulator"
              >Simuler</button>
              <span className="text-xs text-gray-400">Accès limité pour non-membres</span>
            </div>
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
                <p className="text-gray-500 text-xs leading-tight mb-2">{service.detailedDescription}</p>
                <div className="text-xs text-gray-400">{service.partners.toLocaleString()} partenaires</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Statistiques d'économies */}
        <motion.div 
          className="bg-gray-50 rounded-3xl p-8 text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <h3 className="font-bold text-2xl mb-4" style={{ color: '#492884' }}>Économies Cumulées</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <motion.div 
                className="font-bold text-3xl mb-2"
                style={{ color: '#EC681F' }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0 }}
                key={dynamicSavings.yearly}
              >
                {(dynamicSavings.yearly / 1000000).toFixed(1)}M FCFA
              </motion.div>
              <div className="text-sm text-gray-600">Économies moyennes/an</div>
            </div>
            <div>
              <motion.div 
                className="font-bold text-3xl mb-2"
                style={{ color: '#492884' }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                key={dynamicSavings.percentage}
              >
                {dynamicSavings.percentage}%
              </motion.div>
              <div className="text-sm text-gray-600">Réduction moyenne</div>
            </div>
            <div>
              <motion.div 
                className="font-bold text-3xl text-gray-700 mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                key={dynamicSavings.totalPartners}
              >
                {dynamicSavings.totalPartners.toLocaleString()}
              </motion.div>
              <div className="text-sm text-gray-600">Partenaires actifs</div>
            </div>
          </div>
        </motion.div>

        {/* Options principales - Explorer/Simuler/S'inscrire */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          {/* Bouton Explorer l'app */}
          <motion.button 
            onClick={handleExploreApp}
            className="w-full text-gray-700 bg-gray-100 px-6 py-4 rounded-2xl text-lg font-semibold flex items-center justify-center space-x-3 hover:bg-gray-200 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-explore-app"
          >
            <i className="fas fa-compass text-gray-600"></i>
            <span>Explorer l'application</span>
          </motion.button>

          {/* Bouton Simuler */}
          <motion.button 
            onClick={handleSimulatorClick}
            className="w-full text-white px-6 py-4 rounded-2xl text-lg font-semibold flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ backgroundColor: '#EC681F' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-simulate-main"
          >
            <i className="fas fa-calculator text-white"></i>
            <span>Simuler mes économies</span>
          </motion.button>

          {/* Bouton S'inscrire principal */}
          <motion.button 
            onClick={handleJoinClub}
            className="w-full text-white px-6 py-4 rounded-2xl text-lg font-bold flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transition-all duration-300"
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
            <span>S'inscrire au Club O</span>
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