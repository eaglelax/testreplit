import React from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { UserIcon, UsersIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const ProfileTypeScreen: React.FC = () => {
  const [, setLocation] = useLocation();

  const handleParticulierClick = () => {
    setLocation('/profile/setup-particulier');
  };

  const handleProClick = () => {
    setLocation('/profile/setup-pro');
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Progress Indicator */}
      <motion.div 
        className="flex justify-center pt-8 pb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex space-x-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#492884' }}></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        </div>
      </motion.div>

      {/* Main Container */}
      <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-6xl">
          {/* Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
              Choisissez votre profil
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sélectionnez le type de compte qui correspond le mieux à vos besoins pour une expérience personnalisée
            </p>
          </motion.div>

          {/* Profile Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Particulier Card */}
            <motion.div 
              className="bg-white rounded-3xl border-2 border-gray-200 p-8 relative cursor-pointer transition-all duration-200 hover:border-purple-400 hover:shadow-xl hover:scale-105"
              onClick={handleParticulierClick}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              data-testid="card-particulier"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center">
                  <UserIcon className="w-16 h-16" style={{ color: '#492884' }} />
                </div>
              </div>

              {/* Title */}
              <h2 className="font-semibold text-2xl text-gray-900 text-center mb-4">
                Particulier
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Pour les individus et familles qui souhaitent optimiser leurs dépenses quotidiennes
              </p>

              {/* Benefits */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#492884' }} />
                  <span className="text-gray-700 text-sm">Cashback sur tous vos achats</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#492884' }} />
                  <span className="text-gray-700 text-sm">IA personnalisée pour économiser</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#492884' }} />
                  <span className="text-gray-700 text-sm">Protection famille intégrée</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#492884' }} />
                  <span className="text-gray-700 text-sm">Support client prioritaire</span>
                </div>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="text-2xl font-bold mb-1" style={{ color: '#492884' }}>
                  À partir de 5 000 FCFA
                </div>
                <div className="text-sm text-gray-500">par mois</div>
              </div>

              {/* CTA Button */}
              <motion.button 
                className="w-full py-4 px-6 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: '#492884' }}
                whileHover={{ backgroundColor: '#EC681F', scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="button-particulier"
              >
                Choisir Particulier
              </motion.button>
            </motion.div>

            {/* Professionnel Card */}
            <motion.div 
              className="bg-white rounded-3xl border-2 border-gray-200 p-8 relative cursor-pointer transition-all duration-200 hover:border-orange-400 hover:shadow-xl hover:scale-105"
              onClick={handleProClick}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              data-testid="card-professionnel"
            >
              {/* Pro Badge */}
              <div className="absolute -top-3 -right-3">
                <div className="text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider" style={{ backgroundColor: '#EC681F' }}>
                  PRO
                </div>
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center">
                  <UsersIcon className="w-16 h-16" style={{ color: '#EC681F' }} />
                </div>
              </div>

              {/* Title */}
              <h2 className="font-semibold text-2xl text-gray-900 text-center mb-4">
                Professionnel
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Pour les entreprises qui veulent optimiser leurs coûts et gérer leurs équipes
              </p>

              {/* Benefits */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#EC681F' }} />
                  <span className="text-gray-700 text-sm">ROI jusqu'à 300% sur achats</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#EC681F' }} />
                  <span className="text-gray-700 text-sm">Gestion équipe centralisée</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#EC681F' }} />
                  <span className="text-gray-700 text-sm">Analytics business avancées</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#EC681F' }} />
                  <span className="text-gray-700 text-sm">Account manager dédié</span>
                </div>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="text-2xl font-bold mb-1" style={{ color: '#EC681F' }}>
                  À partir de 25 000 FCFA
                </div>
                <div className="text-sm text-gray-500">par mois</div>
              </div>

              {/* CTA Button */}
              <motion.button 
                className="w-full py-4 px-6 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: '#EC681F' }}
                whileHover={{ filter: 'brightness(1.1)', scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="button-professionnel"
              >
                Choisir Professionnel
              </motion.button>
            </motion.div>
          </div>

          {/* Footer Note */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              Vous pourrez changer de type de compte à tout moment depuis votre profil
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTypeScreen;