import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CreditCard, X, CheckCircle, MessageCircle } from "lucide-react";

const PaymentErrorScreen = () => {
  const [screenSize, setScreenSize] = useState('large');
  const [isRetrying, setIsRetrying] = useState(false);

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

  const paymentMethods = [
    { id: 'wave', name: 'Wave', color: 'bg-blue-500', letter: 'W', logo: 'wave' },
    { id: 'orange', name: 'Orange', color: 'bg-white', letter: 'O', logo: 'orange' },
    { id: 'mtn', name: 'MTN', color: 'bg-yellow-400', letter: 'M', logo: 'mtn' },
    { id: 'visa', name: 'Visa', color: 'bg-white', letter: 'V', logo: 'visa' }
  ];

  const closeModal = () => {
    console.log('Modal fermée');
  };

  const retryPayment = () => {
    setIsRetrying(true);
    
    // Simulation retry
    setTimeout(() => {
      setIsRetrying(false);
      console.log('Retry paiement');
    }, 2000);
  };

  const contactSupport = () => {
    console.log('Contact support');
  };

  const selectPaymentMethod = (methodId: string) => {
    console.log(`Méthode de paiement sélectionnée: ${methodId}`);
  };

  const WaveLogo = () => (
    <svg width="20" height="20" viewBox="0 0 100 100" className="text-white">
      {/* Pingouin Wave simplifié */}
      <ellipse cx="50" cy="70" rx="18" ry="22" fill="black"/>
      {/* Ventre blanc */}
      <ellipse cx="50" cy="72" rx="10" ry="14" fill="white"/>
      {/* Tête */}
      <circle cx="50" cy="35" r="15" fill="black"/>
      {/* Yeux */}
      <circle cx="46" cy="32" r="2.5" fill="white"/>
      <circle cx="54" cy="32" r="2.5" fill="white"/>
      {/* Bec orange */}
      <polygon points="50,38 47,42 53,42" fill="#FF8C00"/>
      {/* Pattes oranges */}
      <ellipse cx="44" cy="88" rx="4" ry="2" fill="#FF8C00"/>
      <ellipse cx="56" cy="88" rx="4" ry="2" fill="#FF8C00"/>
      {/* Aile */}
      <ellipse cx="40" cy="65" rx="6" ry="12" fill="black"/>
    </svg>
  );

  const OrangeLogo = () => (
    <svg width="22" height="22" viewBox="0 0 100 60" className="text-orange-500">
      {/* Flèche noire */}
      <path d="M15 45 L45 15 L35 15 L35 5 L55 5 L55 25 L45 25 L15 55 Z" fill="black"/>
      {/* Flèche orange */}
      <path d="M45 15 L75 15 L75 5 L85 20 L75 35 L75 25 L45 25 Z" fill="#FF6600"/>
    </svg>
  );

  const MtnLogo = () => (
    <svg width="20" height="20" viewBox="0 0 100 100" className="text-teal-600">
      {/* Téléphone principal */}
      <rect x="30" y="20" width="25" height="45" rx="3" fill="white" stroke="#2D7D7D" strokeWidth="2"/>
      {/* Écran */}
      <rect x="32" y="25" width="21" height="20" fill="#2D7D7D"/>
      {/* CFA dans l'écran */}
      <text x="42.5" y="37" fontSize="6" fill="white" textAnchor="middle" fontWeight="bold">CFA</text>
      {/* Boutons */}
      <circle cx="39" cy="55" r="1.5" fill="#2D7D7D"/>
      <circle cx="45" cy="55" r="1.5" fill="#2D7D7D"/>
      {/* Cartes en arrière-plan */}
      <rect x="45" y="15" width="20" height="30" rx="2" fill="#2D7D7D" opacity="0.8"/>
      <rect x="50" y="10" width="20" height="30" rx="2" fill="black" opacity="0.6"/>
      {/* Section rouge */}
      <rect x="32" y="50" width="21" height="8" fill="#E53E3E"/>
    </svg>
  );

  const VisaLogo = () => (
    <svg width="22" height="14" viewBox="0 0 100 30" className="text-blue-600">
      {/* V - avec orange */}
      <path d="M5 5 L15 25 L20 25 L30 5 L25 5 L17.5 20 L10 5 Z" fill="#1A5296"/>
      <path d="M5 5 L10 5 L17.5 20 L15 25 L5 5" fill="#F79100"/>
      
      {/* I */}
      <rect x="32" y="5" width="5" height="20" fill="#1A5296"/>
      
      {/* S */}
      <path d="M40 5 L55 5 L55 10 L45 10 L45 12.5 L53 12.5 L53 17.5 L45 17.5 L45 20 L55 20 L55 25 L40 25 L40 20 L50 20 L50 17.5 L42 17.5 L42 12.5 L50 12.5 L50 10 L40 10 Z" fill="#1A5296"/>
      
      {/* A */}
      <path d="M58 25 L60 20 L70 20 L72 25 L77 25 L68 5 L62 5 L53 25 Z M62 15 L65 8 L68 15 Z" fill="#1A5296"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-club-o-bg bg-opacity-50 backdrop-blur-md flex items-center justify-center p-4 z-50" data-testid="payment-error-backdrop">
      {/* Modal Container */}
      <motion.div 
        className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 sm:p-8 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.68, -0.55, 0.265, 1.55] }}
        data-testid="payment-error-modal"
      >
        {/* Close Button */}
        <motion.button 
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          data-testid="close-button"
        >
          <X size={24} />
        </motion.button>

        {/* Error Icon */}
        <motion.div 
          className="flex justify-center mb-4 sm:mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.4 }}
        >
          <motion.div 
            className="bg-red-50 rounded-full p-3 sm:p-4 relative"
            animate={{ 
              x: [0, -2, 2, 0]
            }}
            transition={{
              duration: 0.5,
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              <CreditCard 
                size={screenSize === 'small' ? 48 : 64} 
                className="text-club-o-orange"
              />
              {/* X Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
              >
                <X 
                  size={screenSize === 'small' ? 24 : 32} 
                  className="text-red-500 stroke-[3]"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h2 
          className="font-manrope text-xl sm:text-2xl font-bold text-gray-900 text-center mb-3 sm:mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          data-testid="error-title"
        >
          Échec du paiement
        </motion.h2>

        {/* Description */}
        <motion.p 
          className="text-gray-600 text-center mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          data-testid="error-description"
        >
          Une erreur s'est produite lors du traitement de votre paiement. Pas d'inquiétude, aucun montant n'a été débité.
        </motion.p>

        {/* Payment Alternatives */}
        <motion.div 
          className="mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h3 className="text-sm font-medium text-gray-700 mb-3">Essayer avec un autre moyen :</h3>
          
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={method.id}
                className="bg-gray-50 rounded-xl p-3 flex items-center justify-center cursor-pointer hover:shadow-lg transition-all duration-150"
                onClick={() => selectPaymentMethod(method.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                data-testid={`payment-method-${method.id}`}
              >
                <div className="text-center">
                  <div className={`w-8 h-8 ${method.color} rounded mx-auto mb-2 flex items-center justify-center ${(method.id === 'orange' || method.id === 'visa') ? 'border border-gray-200' : ''}`}>
                    {method.logo === 'wave' ? (
                      <WaveLogo />
                    ) : method.logo === 'orange' ? (
                      <OrangeLogo />
                    ) : method.logo === 'mtn' ? (
                      <MtnLogo />
                    ) : method.logo === 'visa' ? (
                      <VisaLogo />
                    ) : (
                      <span className="text-white text-xs font-bold">{method.letter}</span>
                    )}
                  </div>
                  <span className="text-xs text-gray-600">{method.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {/* Primary CTA */}
          <motion.button 
            onClick={retryPayment}
            disabled={isRetrying}
            className={`w-full h-11 sm:h-12 rounded-xl text-white font-semibold text-sm sm:text-base transition-all duration-150 ${
              isRetrying ? 'bg-gray-400 cursor-not-allowed' : 'bg-club-o-purple hover:bg-club-o-orange'
            }`}
            whileHover={{ scale: isRetrying ? 1 : 1.02 }}
            whileTap={{ scale: isRetrying ? 1 : 0.98 }}
            data-testid="retry-button"
          >
            {isRetrying ? (
              <span className="flex items-center justify-center">
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, ease: "linear", repeat: Infinity }}
                />
                Traitement...
              </span>
            ) : (
              "Réessayer le paiement"
            )}
          </motion.button>

          {/* Secondary CTA */}
          <motion.button 
            onClick={contactSupport}
            className="w-full h-11 sm:h-12 rounded-xl bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white font-semibold text-sm sm:text-base transition-all duration-150 flex items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="support-button"
          >
            <MessageCircle size={16} className="mr-2" />
            Contacter le support
          </motion.button>
        </motion.div>

        {/* Info */}
        <motion.div 
          className="mt-4 sm:mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <p className="text-xs text-gray-500 flex items-center justify-center">
            <CheckCircle size={14} className="mr-1" />
            Paiement sécurisé • Support 24/7
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentErrorScreen;