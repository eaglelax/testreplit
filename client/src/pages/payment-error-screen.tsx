import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CreditCard, X, CheckCircle, MessageCircle, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import waveLogoUrl from "@assets/LOGO MOBILE MONEY-04_1755419086999.jpg";
import orangeLogoUrl from "@assets/LOGO MOBILE MONEY-03_1755419163518.jpg";
import mtnLogoUrl from "@assets/LOGO MOBILE MONEY-05_1755419241002.jpg";
import visaLogoUrl from "@assets/LOGO MOBILE MONEY-01_1755419300072.jpg";

const PaymentErrorScreen = () => {
  const [screenSize, setScreenSize] = useState('large');
  const [isRetrying, setIsRetrying] = useState(false);
  const [showErrorDetails, setShowErrorDetails] = useState(false);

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
    { id: 'orange', name: 'Orange', color: 'bg-orange-500', letter: 'O', logo: 'orange' },
    { id: 'mtn', name: 'MTN', color: 'bg-yellow-400', letter: 'M', logo: 'mtn' },
    { id: 'visa', name: 'Visa', color: 'bg-blue-700', letter: 'V', logo: 'visa' }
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

  const toggleErrorDetails = () => {
    setShowErrorDetails(!showErrorDetails);
  };

  // Simulated error details - in real app, this would come from the payment response
  const errorDetails = {
    code: "PAYMENT_DECLINED_001",
    timestamp: new Date().toLocaleString('fr-FR'),
    reference: "TXN_" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    reason: "Fonds insuffisants ou carte expirée",
    provider: "Orange Money Gateway"
  };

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
                  <div className="w-8 h-8 rounded mx-auto mb-2 flex items-center justify-center overflow-hidden">
                    {method.logo === 'wave' ? (
                      <img src={waveLogoUrl} alt="Wave" className="w-full h-full object-cover" />
                    ) : method.logo === 'orange' ? (
                      <img src={orangeLogoUrl} alt="Orange Money" className="w-full h-full object-cover" />
                    ) : method.logo === 'mtn' ? (
                      <img src={mtnLogoUrl} alt="MTN MoMo" className="w-full h-full object-cover" />
                    ) : method.logo === 'visa' ? (
                      <img src={visaLogoUrl} alt="Visa" className="w-full h-full object-cover" />
                    ) : (
                      <div className={`w-full h-full ${method.color} rounded flex items-center justify-center`}>
                        <span className="text-white text-xs font-bold">{method.letter}</span>
                      </div>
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

        {/* Error Details Toggle */}
        <motion.div 
          className="mt-4 sm:mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <motion.button
            onClick={toggleErrorDetails}
            className="w-full flex items-center justify-center text-gray-600 hover:text-gray-800 text-sm font-medium py-2 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="error-details-toggle"
          >
            <AlertTriangle size={16} className="mr-2" />
            Détails de l'erreur
            {showErrorDetails ? (
              <ChevronUp size={16} className="ml-1" />
            ) : (
              <ChevronDown size={16} className="ml-1" />
            )}
          </motion.button>

          {/* Error Details Panel */}
          <motion.div
            initial={false}
            animate={{
              height: showErrorDetails ? "auto" : 0,
              opacity: showErrorDetails ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div 
              className="bg-gray-50 rounded-xl p-4 mt-3 border border-gray-200"
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
              data-testid="error-details-panel"
            >
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Code d'erreur:</span>
                  <span className="text-gray-600 font-mono">{errorDetails.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Référence:</span>
                  <span className="text-gray-600 font-mono">{errorDetails.reference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Horodatage:</span>
                  <span className="text-gray-600">{errorDetails.timestamp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Raison:</span>
                  <span className="text-gray-600">{errorDetails.reason}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Fournisseur:</span>
                  <span className="text-gray-600">{errorDetails.provider}</span>
                </div>
              </div>
              
              {/* Copy Reference Button */}
              <motion.button
                onClick={() => {
                  navigator.clipboard.writeText(errorDetails.reference);
                  console.log('Référence copiée:', errorDetails.reference);
                }}
                className="w-full mt-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="copy-reference-button"
              >
                Copier la référence
              </motion.button>
            </motion.div>
          </motion.div>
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