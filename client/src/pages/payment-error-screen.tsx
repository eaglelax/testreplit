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
    <div 
      className="min-h-screen bg-opacity-50 backdrop-blur-md flex items-center justify-center p-4 z-50" 
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
      data-testid="payment-error-backdrop"
    >
      {/* Modal Container */}
      <motion.div 
        className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 sm:p-10 relative"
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
          className="flex justify-center mb-6 sm:mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.4 }}
        >
          <motion.div 
            className="bg-red-50 rounded-full p-4 sm:p-5 relative"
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
                size={screenSize === 'small' ? 56 : 72} 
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
                  size={screenSize === 'small' ? 28 : 36} 
                  className="text-red-500 stroke-[3]"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h2 
          className="font-manrope text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          data-testid="error-title"
        >
          Échec du paiement
        </motion.h2>

        {/* Description */}
        <motion.p 
          className="text-gray-600 text-center mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg px-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          data-testid="error-description"
        >
          Une erreur s'est produite lors du traitement de votre paiement. Pas d'inquiétude, aucun montant n'a été débité.
        </motion.p>

        {/* Payment Alternatives */}
        <motion.div 
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h3 className="text-base font-medium text-gray-700 mb-4">Essayer avec un autre moyen :</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={method.id}
                className="bg-gray-50 rounded-xl p-4 flex items-center justify-center cursor-pointer hover:shadow-lg transition-all duration-150"
                onClick={() => selectPaymentMethod(method.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                data-testid={`payment-method-${method.id}`}
              >
                <div className="text-center">
                  <div className="w-10 h-10 rounded mx-auto mb-3 flex items-center justify-center overflow-hidden">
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
                        <span className="text-white text-sm font-bold">{method.letter}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">{method.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {/* Primary CTA */}
          <motion.button 
            onClick={retryPayment}
            disabled={isRetrying}
            className={`w-full h-12 sm:h-14 rounded-xl text-white font-semibold text-base sm:text-lg transition-all duration-150 ${
              isRetrying ? 'bg-gray-400 cursor-not-allowed' : 'bg-club-o-purple hover:bg-club-o-orange'
            }`}
            whileHover={{ scale: isRetrying ? 1 : 1.02 }}
            whileTap={{ scale: isRetrying ? 1 : 0.98 }}
            data-testid="retry-button"
          >
            {isRetrying ? (
              <span className="flex items-center justify-center">
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"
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
            className="w-full h-12 sm:h-14 rounded-xl bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white font-semibold text-base sm:text-lg transition-all duration-150 flex items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="support-button"
          >
            <MessageCircle size={18} className="mr-3" />
            Contacter le support
          </motion.button>
        </motion.div>

        {/* Error Details Toggle */}
        <motion.div 
          className="mt-6 sm:mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <motion.button
            onClick={toggleErrorDetails}
            className="w-full flex items-center justify-center text-gray-600 hover:text-gray-800 text-base font-medium py-3 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="error-details-toggle"
          >
            <AlertTriangle size={18} className="mr-2" />
            Détails de l'erreur
            {showErrorDetails ? (
              <ChevronUp size={18} className="ml-2" />
            ) : (
              <ChevronDown size={18} className="ml-2" />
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
              className="bg-gray-50 rounded-xl p-5 mt-4 border border-gray-200"
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
              data-testid="error-details-panel"
            >
              <div className="space-y-3 text-sm">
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
                className="w-full mt-4 py-3 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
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
          className="mt-6 sm:mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <p className="text-sm text-gray-500 flex items-center justify-center">
            <CheckCircle size={16} className="mr-2" />
            Paiement sécurisé • Support 24/7
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentErrorScreen;