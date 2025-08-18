import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeftIcon,
  CheckIcon,
  CreditCardIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import waveLogoUrl from "@assets/LOGO MOBILE MONEY-04_1755419086999.jpg";
import orangeMoneyLogoUrl from "@assets/LOGO MOBILE MONEY-03_1755419163518.jpg";
import mtnMomoLogoUrl from "@assets/LOGO MOBILE MONEY-05_1755419241002.jpg";
import visaLogoUrl from "@assets/LOGO MOBILE MONEY-01_1755419300072.jpg";

const PaymentSubscriptionScreen = () => {
  const [, setLocation] = useLocation();
  const [selectedPayment, setSelectedPayment] = useState<string | null>("wave");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBack = () => {
    setLocation("/subscriptions/plans");
  };

  const handlePaymentSelect = (paymentMethod: string) => {
    setSelectedPayment(paymentMethod);
  };

  const handleConfirmPayment = async () => {
    if (!selectedPayment) return;
    
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setLocation("/subscriptions/active");
    }, 2000);
  };

  const handlePayLater = () => {
    setLocation("/home");
  };

  const paymentMethods = [
    {
      id: "wave",
      name: "Wave",
      description: "Paiement mobile sécurisé",
      recommended: true,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-400"
    },
    {
      id: "orange",
      name: "Orange Money",
      description: "Portefeuille mobile Orange",
      color: "text-orange-500",
      bgColor: "bg-gray-50",
      borderColor: "border-orange-500"
    },
    {
      id: "mtn",
      name: "MTN MoMo",
      description: "Mobile Money MTN",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-500"
    },
    {
      id: "visa",
      name: "Visa",
      description: "Cartes bancaires",
      color: "text-blue-700",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-400"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.div 
        className="sticky top-0 bg-white border-b border-gray-100 z-10 px-4 py-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-md mx-auto flex items-center">
          <motion.button 
            onClick={handleBack}
            className="p-2 -ml-2 hover:bg-gray-50 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="back-button"
          >
            <ArrowLeftIcon className="w-6 h-6 text-club-o-purple" />
          </motion.button>
          <h1 className="font-manrope font-semibold text-lg text-gray-900 ml-2">Paiement</h1>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Plan Recap Card */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Plan Header */}
          <div className="bg-club-o-purple text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-manrope font-bold text-xl">Plan Premium</h2>
                <p className="text-purple-100 text-sm mt-1">Accès illimité à toutes les familles</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">15 000</div>
                <div className="text-sm text-purple-100">FCFA/mois</div>
              </div>
            </div>
          </div>

          {/* Plan Benefits */}
          <div className="p-6 space-y-3">
            {[
              "Jusqu'à 50% d'économies",
              "Accès prioritaire aux nouveautés", 
              "Support client premium 24/7"
            ].map((benefit, index) => (
              <motion.div 
                key={index}
                className="flex items-center space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              >
                <CheckIcon className="w-5 h-5 text-club-o-purple flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Payment Methods Title */}
        <motion.div 
          className="flex items-center space-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <CreditCardIcon className="w-6 h-6 text-club-o-purple" />
          <h2 className="font-manrope font-semibold text-xl text-gray-900">
            Choisissez votre moyen de paiement
          </h2>
        </motion.div>

        {/* Payment Methods Grid */}
        <div className="space-y-4">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={method.id}
              className={`
                bg-white rounded-2xl border-2 p-6 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-lg
                ${selectedPayment === method.id 
                  ? `${method.borderColor} shadow-lg` 
                  : 'border-gray-200 hover:border-club-o-purple'
                }
              `}
              onClick={() => handlePaymentSelect(method.id)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`payment-method-${method.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className={`w-12 h-12 ${method.bgColor} rounded-xl flex items-center justify-center`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {method.id === 'wave' && (
                      <img 
                        src={waveLogoUrl} 
                        alt="Wave Logo" 
                        className="w-8 h-8 object-contain"
                      />
                    )}
                    {method.id === 'orange' && (
                      <img 
                        src={orangeMoneyLogoUrl} 
                        alt="Orange Money Logo" 
                        className="w-8 h-8 object-contain"
                      />
                    )}
                    {method.id === 'mtn' && (
                      <img 
                        src={mtnMomoLogoUrl} 
                        alt="MTN MoMo Logo" 
                        className="w-8 h-8 object-contain"
                      />
                    )}
                    {method.id === 'visa' && (
                      <img 
                        src={visaLogoUrl} 
                        alt="Visa Logo" 
                        className="w-8 h-8 object-contain"
                      />
                    )}
                  </motion.div>
                  <div>
                    <div className="font-semibold text-gray-900">{method.name}</div>
                    <div className="text-sm text-gray-500">{method.description}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {method.recommended && (
                    <motion.span 
                      className={`${method.id === 'wave' ? 'bg-cyan-500' : 'bg-emerald-500'} text-white text-xs px-2 py-1 rounded-full font-medium`}
                      animate={{ opacity: [1, 0.8, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Recommandé
                    </motion.span>
                  )}
                  <motion.div 
                    className={`transition-all duration-300 ${
                      selectedPayment === method.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                  >
                    <CheckIcon className="w-6 h-6 text-club-o-purple" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <motion.div 
          className="space-y-4 pt-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <motion.button
            onClick={handleConfirmPayment}
            disabled={!selectedPayment || isProcessing}
            className={`
              w-full py-4 px-6 rounded-xl font-inter font-semibold text-base transition-all duration-200
              ${selectedPayment && !isProcessing
                ? 'bg-club-o-purple text-white hover:bg-club-o-orange hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
            whileHover={selectedPayment && !isProcessing ? { scale: 1.05, boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)' } : {}}
            whileTap={selectedPayment && !isProcessing ? { scale: 0.98 } : {}}
            data-testid="confirm-payment-button"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center space-x-2">
                <motion.div 
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <span>Traitement en cours...</span>
              </div>
            ) : (
              `Confirmer le paiement - 15 000 FCFA`
            )}
          </motion.button>

          <motion.button
            onClick={handlePayLater}
            className="w-full py-3 px-6 text-club-o-purple font-inter font-medium text-base hover:underline transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="pay-later-button"
          >
            Payer plus tard
          </motion.button>
        </motion.div>

        {/* Security Notice */}
        <motion.div 
          className="flex items-center justify-center space-x-2 text-gray-500 text-sm pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <ShieldCheckIcon className="w-4 h-4" />
          <span>Paiements sécurisés • Cryptage SSL • Remboursement garanti</span>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentSubscriptionScreen;