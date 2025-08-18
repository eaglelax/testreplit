import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { UserIcon, UsersIcon, CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const ProfileTypeScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [selectedProfile, setSelectedProfile] = useState<'particulier' | 'professionnel' | null>(null);

  const handleParticulierClick = () => {
    setSelectedProfile('particulier');
  };

  const handleProClick = () => {
    setSelectedProfile('professionnel');
  };

  const handleContinue = () => {
    if (selectedProfile === 'particulier') {
      setLocation('/profile/setup-particulier');
    } else if (selectedProfile === 'professionnel') {
      setLocation('/profile/setup-pro');
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(circle at center, #492884, #1C1636)' }}>
      {/* Progress Indicator */}
      <motion.div 
        className="flex justify-center pt-8 pb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex space-x-2">
          <div className="w-2 h-2 rounded-full bg-white opacity-90"></div>
          <div className="w-2 h-2 rounded-full bg-white opacity-90"></div>
          <div className="w-2 h-2 rounded-full bg-white opacity-90"></div>
          <div className="w-2 h-2 rounded-full bg-white opacity-90"></div>
          <div className="w-2 h-2 rounded-full bg-white opacity-30"></div>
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
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Choisissez votre profil
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-4">
              Sélectionnez le type de compte qui correspond le mieux à vos besoins pour une expérience personnalisée
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-300">
              <span className="text-sm">Étape 1</span>
              <ArrowRightIcon className="w-4 h-4" />
              <span className="text-sm opacity-60">Configuration profil</span>
              <ArrowRightIcon className="w-4 h-4" />
              <span className="text-sm opacity-60">Bifurcation parcours</span>
            </div>
          </motion.div>

          {/* Profile Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Particulier Card */}
            <motion.div 
              className={`bg-white rounded-3xl border-2 p-8 relative cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 ${
                selectedProfile === 'particulier' 
                  ? 'border-purple-400 shadow-xl ring-4 ring-purple-100' 
                  : 'border-gray-200 hover:border-purple-400'
              }`}
              onClick={handleParticulierClick}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              data-testid="card-particulier"
            >
              {/* Selection indicator */}
              {selectedProfile === 'particulier' && (
                <div className="absolute -top-3 -right-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
              )}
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

              {/* Profile type tag */}
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                  Configuration Simple
                </span>
              </div>
            </motion.div>

            {/* Professionnel Card */}
            <motion.div 
              className={`bg-white rounded-3xl border-2 p-8 relative cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 ${
                selectedProfile === 'professionnel' 
                  ? 'border-orange-400 shadow-xl ring-4 ring-orange-100' 
                  : 'border-gray-200 hover:border-orange-400'
              }`}
              onClick={handleProClick}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              data-testid="card-professionnel"
            >
              {/* Selection indicator */}
              {selectedProfile === 'professionnel' && (
                <div className="absolute -top-3 -right-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
              )}
              {/* Pro Badge - only show if not selected */}
              {selectedProfile !== 'professionnel' && (
                <div className="absolute -top-3 -right-3">
                  <div className="text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider" style={{ backgroundColor: '#EC681F' }}>
                    PRO
                  </div>
                </div>
              )}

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

              {/* Profile type tag */}
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">
                  Configuration Avancée
                </span>
              </div>
            </motion.div>
          </div>

          {/* Continue Button */}
          {selectedProfile && (
            <motion.div 
              className="flex justify-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.button
                onClick={handleContinue}
                className="px-12 py-4 bg-white text-gray-900 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                data-testid="button-suivant"
              >
                <div className="flex items-center space-x-3">
                  <span>SUIVANT</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </div>
              </motion.button>
            </motion.div>
          )}

          {/* Bifurcation Info */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
              <h3 className="text-white font-semibold mb-3">Bifurcation du parcours</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-purple-500/20 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <UserIcon className="w-4 h-4 text-purple-300" />
                    <span className="text-purple-200 font-medium">Particulier</span>
                  </div>
                  <p className="text-gray-300">→ Configuration familiale simple</p>
                  <p className="text-gray-300">→ Gestion jusqu'à 4 sous-comptes</p>
                </div>
                <div className="bg-orange-500/20 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <UsersIcon className="w-4 h-4 text-orange-300" />
                    <span className="text-orange-200 font-medium">Professionnel</span>
                  </div>
                  <p className="text-gray-300">→ Configuration équipe avancée</p>
                  <p className="text-gray-300">→ Gestion jusqu'à 10 collaborateurs</p>
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-4">
                Vous pourrez changer de type de compte à tout moment depuis votre profil
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTypeScreen;