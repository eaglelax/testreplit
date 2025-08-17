import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeftIcon,
  CheckIcon,
  XMarkIcon,
  UserIcon,
  SparklesIcon,
  UsersIcon,
  StarIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 16_1755430926169.png";

const SubscriptionPlansScreen = () => {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<string | null>("premium");

  const handleBack = () => {
    setLocation("/group/integration/success");
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    // Navigation vers la page de paiement ou confirmation
    setLocation("/payment/setup");
  };

  const plans = [
    {
      id: "essentiel",
      name: "Essentiel",
      description: "Parfait pour débuter",
      price: "5 000",
      currency: "FCFA/mois",
      icon: UserIcon,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      buttonText: "Commencer",
      buttonStyle: "secondary",
      features: [
        "Accès à 3 familles de services",
        "Économies jusqu'à 15%",
        "Support standard",
        "Application mobile"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      description: "Le plus populaire",
      price: "15 000",
      currency: "FCFA/mois",
      icon: SparklesIcon,
      iconBg: "bg-orange-100",
      iconColor: "text-club-o-orange",
      buttonText: "Choisir Premium",
      buttonStyle: "primary",
      recommended: true,
      features: [
        "Accès à 7 familles de services",
        "Économies jusqu'à 35%",
        "IA personnalisée",
        "Support prioritaire 24/7",
        "Groupes exclusifs"
      ]
    },
    {
      id: "pro",
      name: "Pro",
      description: "Pour les professionnels",
      price: "35 000",
      currency: "FCFA/mois",
      icon: UsersIcon,
      iconBg: "bg-purple-100",
      iconColor: "text-club-o-purple",
      buttonText: "Choisir Pro",
      buttonStyle: "secondary",
      features: [
        "Accès complet 10 familles",
        "Économies jusqu'à 50%",
        "Gestion d'équipe",
        "Analytics avancées",
        "Account manager dédié"
      ]
    }
  ];

  const comparisonFeatures = [
    {
      name: "Familles de services",
      essentiel: "3",
      premium: "7",
      pro: "10"
    },
    {
      name: "Économies maximales",
      essentiel: "15%",
      premium: "35%",
      pro: "50%"
    },
    {
      name: "IA personnalisée",
      essentiel: false,
      premium: true,
      pro: true
    },
    {
      name: "Gestion d'équipe",
      essentiel: false,
      premium: false,
      pro: true
    }
  ];

  const faqItems = [
    {
      question: "Puis-je changer de plan à tout moment ?",
      answer: "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment depuis votre espace membre."
    },
    {
      question: "Y a-t-il des frais cachés ?",
      answer: "Aucun frais caché. Le prix affiché est tout inclus, sans surprise sur votre facture."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header 
        className="bg-white border-b border-gray-100 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Logo Club O avec animation orbital */}
              <div className="relative w-12 h-12 bg-gradient-to-br from-club-o-purple to-club-o-orange rounded-xl flex items-center justify-center">
                <span className="font-manrope font-bold text-xl text-white">O</span>
                <motion.div 
                  className="absolute w-2 h-2 bg-club-o-orange rounded-full"
                  style={{ transformOrigin: "24px 0" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  initial={{ top: "6px", right: "6px" }}
                />
              </div>
              <div>
                <h1 className="font-manrope font-bold text-xl text-gray-900">leclub</h1>
                <p className="text-sm text-gray-500">Choisissez votre plan</p>
              </div>
            </div>
            
            {/* Back Button */}
            <motion.button 
              onClick={handleBack}
              className="p-2 rounded-lg border border-gray-200 hover:border-club-o-purple transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="back-button"
            >
              <ArrowLeftIcon className="w-6 h-6 text-gray-600" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div 
            className="inline-flex items-center justify-center w-16 h-16 bg-purple-50 rounded-full mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
          >
            <SparklesIcon className="w-8 h-8 text-club-o-purple" />
          </motion.div>
          
          <h1 className="font-manrope font-bold text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
            Choisissez votre plan Club O
          </h1>
          
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez des économies exceptionnelles avec nos plans conçus pour tous les besoins. 
            Commencez votre voyage vers plus d'épargne dès aujourd'hui.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className={`
                relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer
                ${plan.recommended 
                  ? 'border-club-o-orange shadow-lg' 
                  : selectedPlan === plan.id 
                    ? 'border-club-o-purple shadow-lg'
                    : 'border-gray-200 hover:border-club-o-purple hover:shadow-lg'
                }
                hover:scale-105
              `}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              onClick={() => setSelectedPlan(plan.id)}
              data-testid={`plan-card-${plan.id}`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <motion.div 
                  className="absolute top-6 right-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                >
                  <span className="bg-gradient-to-r from-club-o-orange to-orange-400 px-3 py-1 rounded-full text-white font-inter font-medium text-sm">
                    Recommandé
                  </span>
                </motion.div>
              )}

              {/* Top Border for Recommended */}
              {plan.recommended && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-club-o-orange to-club-o-purple rounded-t-3xl" />
              )}
              
              <div className="text-center mb-8">
                <motion.div 
                  className={`inline-flex items-center justify-center w-12 h-12 ${plan.iconBg} rounded-xl mb-4`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <plan.icon className={`w-6 h-6 ${plan.iconColor}`} />
                </motion.div>
                
                <h3 className="font-manrope font-bold text-2xl text-gray-900 mb-2">{plan.name}</h3>
                <p className="font-inter text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="font-manrope font-bold text-4xl text-gray-900">{plan.price}</span>
                  <span className="font-inter text-lg text-gray-500 ml-1">{plan.currency}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li 
                    key={featureIndex}
                    className="flex items-start space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 1 + index * 0.1 + featureIndex * 0.05 }}
                  >
                    <CheckIcon className="w-5 h-5 text-club-o-purple mt-0.5 flex-shrink-0" />
                    <span className="font-inter text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              
              <motion.button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPlan(plan.id);
                }}
                className={`
                  w-full py-4 px-6 rounded-xl font-inter font-semibold text-base transition-all duration-200
                  ${plan.buttonStyle === 'primary' 
                    ? 'bg-club-o-purple text-white hover:bg-club-o-orange hover:scale-105' 
                    : 'bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white hover:scale-105'
                  }
                `}
                whileHover={{ boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                data-testid={`select-plan-${plan.id}`}
              >
                {plan.buttonText}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Comparison */}
        <motion.div 
          className="bg-gray-50 rounded-3xl p-4 md:p-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="font-manrope font-bold text-2xl text-gray-900 text-center mb-8">
            Comparaison détaillée
          </h2>
          
          <div className="w-full">
            <table className="w-full table-fixed">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left font-inter font-semibold text-gray-900 py-3 px-2 md:py-4 md:px-4 w-2/5">Fonctionnalités</th>
                  <th className="text-center font-inter font-semibold text-gray-900 py-3 px-1 md:py-4 md:px-4 w-1/5 text-xs md:text-base">Essentiel</th>
                  <th className="text-center font-inter font-semibold text-gray-900 py-3 px-1 md:py-4 md:px-4 w-1/5 text-xs md:text-base">Premium</th>
                  <th className="text-center font-inter font-semibold text-gray-900 py-3 px-1 md:py-4 md:px-4 w-1/5 text-xs md:text-base">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {comparisonFeatures.map((feature, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                  >
                    <td className="font-inter text-gray-700 py-3 px-2 md:py-4 md:px-4 text-sm md:text-base">{feature.name}</td>
                    <td className="text-center py-3 px-1 md:py-4 md:px-4">
                      {typeof feature.essentiel === 'boolean' ? (
                        feature.essentiel ? (
                          <CheckIcon className="w-4 h-4 md:w-5 md:h-5 text-club-o-orange mx-auto" />
                        ) : (
                          <XMarkIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="font-inter text-gray-700 text-xs md:text-base">{feature.essentiel}</span>
                      )}
                    </td>
                    <td className="text-center py-3 px-1 md:py-4 md:px-4">
                      {typeof feature.premium === 'boolean' ? (
                        feature.premium ? (
                          <CheckIcon className="w-4 h-4 md:w-5 md:h-5 text-club-o-orange mx-auto" />
                        ) : (
                          <XMarkIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="font-inter text-gray-700 text-xs md:text-base">{feature.premium}</span>
                      )}
                    </td>
                    <td className="text-center py-3 px-1 md:py-4 md:px-4">
                      {typeof feature.pro === 'boolean' ? (
                        feature.pro ? (
                          <CheckIcon className="w-4 h-4 md:w-5 md:h-5 text-club-o-orange mx-auto" />
                        ) : (
                          <XMarkIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="font-inter text-gray-700 text-xs md:text-base">{feature.pro}</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h2 className="font-manrope font-bold text-3xl text-gray-900 mb-12">
            Questions fréquentes
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {faqItems.map((item, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-2xl p-6 border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                    <span className="text-club-o-purple font-bold text-sm">?</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-inter font-semibold text-gray-900 mb-2">
                      {item.question}
                    </h3>
                    <p className="font-inter text-gray-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Final */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div className="bg-gradient-to-r from-purple-500 to-orange-500 rounded-3xl p-1">
            <div className="bg-white rounded-3xl p-12">
              <h2 className="font-manrope font-bold text-3xl text-gray-900 mb-4">
                Prêt à économiser ?
              </h2>
              <p className="font-inter text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Rejoignez des milliers d'utilisateurs qui économisent déjà avec Club O
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <motion.button 
                  onClick={() => handleSelectPlan('premium')}
                  className="bg-club-o-purple text-white flex-1 py-4 px-8 rounded-xl font-inter font-semibold text-base hover:bg-club-o-orange transition-all duration-200"
                  whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="cta-start-free"
                >
                  Commencer gratuitement
                </motion.button>
                <motion.button 
                  className="bg-transparent border-2 border-club-o-purple text-club-o-purple flex-1 py-4 px-8 rounded-xl font-inter font-semibold text-base hover:bg-club-o-purple hover:text-white transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="cta-learn-more"
                >
                  En savoir plus
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        className="bg-gray-50 mt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
      >
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <CheckIcon className="w-4 h-4" />
            <span className="font-inter text-sm">Satisfaction garantie • Annulation simple • Support 24/7</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default SubscriptionPlansScreen;