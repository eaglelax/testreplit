import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  UsersIcon, 
  CheckIcon, 
  KeyIcon,
  InformationCircleIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";

const JoinGroupScreen = () => {
  const [selectedOption, setSelectedOption] = useState<'diamant' | 'custom'>('diamant');
  const [groupId, setGroupId] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [location] = useLocation();

  // Gestion des étapes via URL
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const step = searchParams.get('step');
    if (step) {
      setCurrentStep(parseInt(step, 10) || 1);
    }
  }, [location]);

  const handleSelectDiamant = () => {
    setSelectedOption('diamant');
  };

  const handleSelectCustom = () => {
    setSelectedOption('custom');
  };

  const handleJoinGroup = () => {
    if (selectedOption === 'diamant') {
      console.log("Rejoindre le groupe DIAMANT");
      // Navigation vers la page suivante
    } else {
      if (groupId.trim()) {
        console.log(`Rejoindre le groupe: ${groupId}`);
        // Navigation vers la page suivante
      } else {
        alert("Veuillez saisir un ID de groupe valide");
      }
    }
  };

  const handleSkip = () => {
    console.log("Ignorer pour le moment");
    // Navigation vers la page suivante
  };

  const renderConfirmationStep = () => (
    <>
      {/* Header avec icône et titre */}
      <motion.div 
        className="text-center mt-[29px] mb-[29px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="w-16 h-16 mx-auto mb-4 bg-green-50 rounded-full flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <CheckIcon className="w-8 h-8 text-green-600" strokeWidth={2} />
        </motion.div>
        <h1 className="font-manrope text-2xl font-bold text-gray-900 mb-2">
          Confirmation d'adhésion
        </h1>
        <p className="text-gray-600 text-sm">
          Confirmez votre adhésion au groupe {selectedOption === 'diamant' ? 'DIAMANT' : 'personnalisé'}
        </p>
      </motion.div>

      {/* Message de confirmation */}
      <motion.div 
        className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-center">
          <CheckIcon className="w-12 h-12 mx-auto mb-4 text-green-600" strokeWidth={2} />
          <h3 className="font-manrope font-semibold text-lg text-gray-900 mb-2">
            Prêt à rejoindre !
          </h3>
          <p className="text-gray-600 text-sm">
            Votre demande d'adhésion sera traitée sous 24h. Vous recevrez une notification dès validation.
          </p>
        </div>
      </motion.div>
    </>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderSelectionStep();
      case 2:
        return renderConfirmationStep();
      default:
        return renderSelectionStep();
    }
  };

  const renderSelectionStep = () => (
    <>
      {/* Header avec icône et titre */}
      <motion.div 
        className="text-center mt-[29px] mb-[29px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="w-16 h-16 mx-auto mb-4 bg-purple-50 rounded-full flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <UsersIcon className="w-8 h-8 text-club-o-purple" strokeWidth={2} />
        </motion.div>
        <h1 className="font-manrope text-2xl font-bold text-gray-900 mb-2">
          Rejoindre un groupe
        </h1>
        <p className="text-gray-600 text-sm">
          Optimisez vos économies en groupe et bénéficiez d'avantages collectifs exclusifs
        </p>
      </motion.div>

        {/* Option DIAMANT Recommandée */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div 
            className={`group p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 relative ${
              selectedOption === 'diamant' 
                ? 'bg-orange-50 border-club-o-orange' 
                : 'bg-orange-50/50 border-orange-200 hover:border-club-o-orange'
            }`}
            onClick={handleSelectDiamant}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="diamant-group-card"
          >
            {/* Effet glow pour recommandé */}
            {selectedOption === 'diamant' && (
              <motion.div 
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-club-o-orange to-club-o-purple opacity-20 blur-sm"
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-club-o-orange flex items-center justify-center mr-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <SparklesIcon className="w-6 h-6 text-white" strokeWidth={2} />
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="font-manrope text-lg font-semibold text-gray-900">
                      Groupe DIAMANT
                    </h3>
                    <p className="text-sm text-gray-600">Groupe officiel Club O</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium text-white bg-club-o-orange">
                  RECOMMANDÉ
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                {[
                  'Économies maximales garanties',
                  'Support prioritaire 24/7',
                  'Accès aux offres exclusives'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-700">
                    <CheckIcon className="w-4 h-4 mr-2 text-club-o-purple" strokeWidth={2} />
                    {benefit}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <span className="font-medium text-club-o-orange">47,892</span> membres actifs
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-green-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                    +1K
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="flex items-center mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-4 text-sm text-gray-500">ou</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </motion.div>

        {/* Option ID Custom */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.div 
            className={`group p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
              selectedOption === 'custom' 
                ? 'bg-purple-50 border-club-o-purple' 
                : 'bg-gray-50 border-gray-200 hover:border-club-o-purple'
            }`}
            onClick={handleSelectCustom}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="custom-group-card"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                <KeyIcon className="w-6 h-6 text-gray-600" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-manrope text-lg font-semibold text-gray-900">
                  Groupe personnalisé
                </h3>
                <p className="text-sm text-gray-600">Saisissez l'ID d'un groupe spécifique</p>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ID du groupe
              </label>
              <input 
                type="text" 
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="w-full h-12 px-4 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-club-o-purple focus:ring-4 focus:ring-purple-100 transition-all duration-200"
                placeholder="Ex: AMIGOS-2024-CI"
                maxLength={20}
                data-testid="group-id-input"
              />
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <InformationCircleIcon className="w-4 h-4 mr-1" strokeWidth={2} />
                L'ID vous a été communiqué par l'administrateur du groupe
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button 
            onClick={handleJoinGroup}
            className="w-full h-12 bg-club-o-purple text-white font-semibold rounded-xl hover:bg-club-o-orange transition-all duration-200 transform hover:scale-102 active:scale-98"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="join-group-button"
          >
            {selectedOption === 'diamant' ? 'Rejoindre le groupe DIAMANT' : 'Rejoindre ce groupe'}
          </motion.button>
          
          <motion.button 
            onClick={handleSkip}
            className="w-full h-12 border-2 border-club-o-purple text-club-o-purple font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="skip-button"
          >
            Ignorer pour le moment
          </motion.button>
        </motion.div>

        {/* Info complémentaire */}
        <motion.div 
          className="mt-6 p-4 bg-gray-50 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <div className="flex items-start">
            <InformationCircleIcon className="w-5 h-5 mr-2 mt-0.5 text-club-o-purple" strokeWidth={2} />
            <div className="text-sm text-gray-600">
              <p className="font-medium mb-1">Pourquoi rejoindre un groupe ?</p>
              <p>
                Les groupes permettent de mutualiser les achats et d'obtenir des tarifs préférentiels. 
                Plus le groupe est actif, plus les économies sont importantes.
              </p>
            </div>
          </div>
        </motion.div>
      </>
    );

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {renderStepContent()}
      </div>
    </div>
  );
};

export default JoinGroupScreen;