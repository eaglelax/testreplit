import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  UsersIcon, 
  CurrencyDollarIcon,
  SparklesIcon,
  BoltIcon,
  CheckIcon,
  StarIcon,
  ArrowRightIcon,
  EnvelopeIcon,
  UserIcon,
  HeartIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 16_1755430926169.png";

// Composant Confetti animé
const ConfettiParticle = ({ delay, color, startX }: { delay: number; color: string; startX: number }) => (
  <motion.div
    className="absolute w-3 h-3 rounded-sm"
    style={{
      backgroundColor: color,
      left: `${startX}%`,
      top: '-20px'
    }}
    initial={{ 
      y: -20, 
      x: 0, 
      rotate: 0,
      opacity: 1,
      scale: 1
    }}
    animate={{ 
      y: window.innerHeight + 100,
      x: (Math.random() - 0.5) * 300,
      rotate: 720 + Math.random() * 360,
      opacity: [1, 1, 0.8, 0],
      scale: [1, 1.2, 0.8, 0.5]
    }}
    transition={{
      duration: Math.random() * 4 + 3,
      delay: delay,
      ease: "easeOut"
    }}
  />
);

const GroupIntegrationSuccessScreen = () => {
  const [, setLocation] = useLocation();
  const [showConfetti, setShowConfetti] = useState(true);
  const [showMessage, setShowMessage] = useState(false);

  const handleChooseSubscription = () => {
    setLocation("/subscriptions/plans");
  };

  const handleNext = () => {
    setLocation("/subscriptions/plans");
  };

  const handleReadMessage = () => {
    setShowMessage(!showMessage);
  };

  // Configuration des particules de confetti avec plus d'éléments festifs
  const confettiParticles = Array.from({ length: 80 }, (_, i) => i);
  const confettiColors = ['#492884', '#EC681F', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#F97316'];
  const confettiShapes = ['circle', 'square', 'triangle', 'star'];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animation de confetti festive améliorée */}
      <div className="absolute inset-0 pointer-events-none z-30">
        {confettiParticles.map((particle) => {
          const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
          const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
          const size = Math.random() * 8 + 4; // Tailles variées 4-12px
          
          return (
            <ConfettiParticle
              key={`confetti-${particle}`}
              delay={Math.random() * 3}
              color={color}
              startX={Math.random() * 100}
            />
          );
        })}
        
        {/* Particules d'étoiles spéciales */}
        {Array.from({ length: 15 }, (_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-30px'
            }}
            initial={{ 
              y: -30, 
              scale: 0,
              rotate: 0,
              opacity: 1
            }}
            animate={{ 
              y: window.innerHeight + 50,
              scale: [0, 1.5, 1, 0.5, 0],
              rotate: 1440,
              opacity: [0, 1, 1, 0.5, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              delay: Math.random() * 2.5,
              ease: "easeOut"
            }}
          >
            <StarIcon className="w-4 h-4 text-yellow-400" strokeWidth={2} />
          </motion.div>
        ))}
        
        {/* Particules en forme de cœur pour la célébration */}
        {Array.from({ length: 10 }, (_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-red-400"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-25px',
              fontSize: `${Math.random() * 8 + 12}px`
            }}
            initial={{ 
              y: -25, 
              scale: 0,
              rotate: 0,
              opacity: 1
            }}
            animate={{ 
              y: window.innerHeight + 30,
              scale: [0, 1.2, 1, 0.6, 0],
              rotate: Math.random() * 720,
              opacity: [0, 1, 0.8, 0.3, 0]
            }}
            transition={{
              duration: Math.random() * 4 + 3.5,
              delay: Math.random() * 1.5,
              ease: "easeOut"
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-md mx-auto relative z-10">


        {/* Success Animation Container */}
        <div className="relative text-center mb-8">


          {/* Group Avatar */}
          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              <StarIcon className="w-8 h-8 text-white" strokeWidth={1.5} />
            </motion.div>
            <div className="mt-2">
              <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                Groupe DIAMANT
              </span>
            </div>
          </motion.div>

          {/* Titre Intégration réussie */}
          <motion.div 
            className="space-y-2 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-manrope font-bold text-2xl text-gray-900">
              Intégration réussie
            </h1>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <UserIcon className="w-4 h-4 text-gray-600" strokeWidth={2} />
              <span className="text-sm text-gray-600 font-medium">Particulier</span>
            </div>
          </motion.div>

          {/* Confirmation groupe */}
          <motion.div 
            className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <CheckIcon className="w-5 h-5 text-green-600" strokeWidth={2} />
              <span className="font-semibold text-green-800">Confirmation groupe</span>
            </div>
            <p className="text-center text-green-700 text-sm">
              Vous faites maintenant partie du groupe DIAMANT
            </p>
          </motion.div>

          {/* Message bienvenue groupe */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
          >
            <h2 className="font-manrope font-bold text-xl text-gray-900 mb-2">
              Message bienvenue groupe
            </h2>
            <div className="bg-gray-50 rounded-xl p-4 mb-3">
              <p className="text-gray-700 text-sm leading-relaxed">
                Bienvenue Jean dans notre communauté DIAMANT ! Vous rejoignez une famille de membres privilégiés 
                qui bénéficient d'avantages exclusifs et d'économies maximales sur tous les services Club O.
              </p>
            </div>
            <motion.button 
              onClick={handleReadMessage}
              className="flex items-center space-x-2 text-club-o-purple hover:text-club-o-orange transition-colors duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="read-message-button"
            >
              <EnvelopeIcon className="w-4 h-4" strokeWidth={2} />
              <span className="text-sm font-medium">Lire message</span>
            </motion.button>
            
            {/* Message détaillé */}
            <motion.div 
              className={`mt-3 overflow-hidden ${showMessage ? 'max-h-96' : 'max-h-0'}`}
              initial={false}
              animate={{ 
                maxHeight: showMessage ? 400 : 0,
                opacity: showMessage ? 1 : 0
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  En tant que membre DIAMANT, vous accédez à :
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckIcon className="w-4 h-4 text-green-600 mt-0.5" strokeWidth={2} />
                    <span>Remises exclusives jusqu'à 60% sur tous les services</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckIcon className="w-4 h-4 text-green-600 mt-0.5" strokeWidth={2} />
                    <span>Accès prioritaire aux nouvelles offres</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckIcon className="w-4 h-4 text-green-600 mt-0.5" strokeWidth={2} />
                    <span>Support client dédié 24h/7j</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckIcon className="w-4 h-4 text-green-600 mt-0.5" strokeWidth={2} />
                    <span>Invitations aux événements VIP</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>

          {/* Adhésion communauté */}
          <motion.div 
            className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <HeartIcon className="w-5 h-5 text-purple-600" strokeWidth={2} />
              <span className="font-semibold text-purple-800">Adhésion communauté</span>
            </div>
            <p className="text-center text-purple-700 text-sm">
              Vous faites désormais partie de notre communauté de 15 000+ membres actifs
            </p>
          </motion.div>
        </div>

        {/* Benefits Cards - Section restaurée */}
        <div className="space-y-4 mb-8">
          {[
            {
              icon: CurrencyDollarIcon,
              iconBg: 'bg-green-100',
              iconColor: 'text-green-600',
              title: 'Économies Collectives',
              description: "Jusqu'à 60% de remise sur vos achats",
              badge: '-60%',
              badgeColor: 'text-club-o-orange',
              delay: 1.6
            },
            {
              icon: SparklesIcon,
              iconBg: 'bg-purple-100',
              iconColor: 'text-purple-600',
              title: 'IA Premium',
              description: 'Recommandations personnalisées avancées',
              badge: null,
              delay: 1.8
            },
            {
              icon: BoltIcon,
              iconBg: 'bg-blue-100',
              iconColor: 'text-blue-600',
              title: 'Accès Prioritaire',
              description: 'Nouvelles offres en avant-première',
              badge: null,
              delay: 2.0
            }
          ].map((benefit, index) => (
            <motion.div 
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: benefit.delay, ease: "easeOut" }}
              data-testid={`benefit-card-${index}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${benefit.iconBg} rounded-xl flex items-center justify-center`}>
                  <benefit.icon className={`w-5 h-5 ${benefit.iconColor}`} strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
                {benefit.badge ? (
                  <div className={`font-bold text-lg ${benefit.badgeColor}`}>
                    {benefit.badge}
                  </div>
                ) : (
                  <div className="w-6 h-6 bg-club-o-purple rounded-full flex items-center justify-center">
                    <CheckIcon className="w-3 h-3 text-white" strokeWidth={2} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        </div>

        {/* Benefits Cards */}
        <div className="space-y-4 mb-8">
          {[
            {
              icon: CurrencyDollarIcon,
              iconBg: 'bg-green-100',
              iconColor: 'text-green-600',
              title: 'Économies Collectives',
              description: "Jusqu'à 60% de remise sur vos achats",
              badge: '-60%',
              badgeColor: 'text-club-o-orange',
              delay: 1.2
            },
            {
              icon: SparklesIcon,
              iconBg: 'bg-purple-100',
              iconColor: 'text-purple-600',
              title: 'IA Premium',
              description: 'Recommandations personnalisées avancées',
              badge: null,
              delay: 1.4
            },
            {
              icon: BoltIcon,
              iconBg: 'bg-blue-100',
              iconColor: 'text-blue-600',
              title: 'Accès Prioritaire',
              description: 'Nouvelles offres en avant-première',
              badge: null,
              delay: 1.6
            }
          ].map((benefit, index) => (
            <motion.div 
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: benefit.delay, ease: "easeOut" }}
              data-testid={`benefit-card-${index}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${benefit.iconBg} rounded-xl flex items-center justify-center`}>
                  <benefit.icon className={`w-5 h-5 ${benefit.iconColor}`} strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
                {benefit.badge ? (
                  <div className={`font-bold text-lg ${benefit.badgeColor}`}>
                    {benefit.badge}
                  </div>
                ) : (
                  <div className="w-6 h-6 bg-club-o-purple rounded-full flex items-center justify-center">
                    <CheckIcon className="w-3 h-3 text-white" strokeWidth={2} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bouton → Souscription abonnement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.2, ease: "easeOut" }}
        >
          <motion.button 
            onClick={handleChooseSubscription}
            className="w-full bg-club-o-purple text-white font-medium py-4 px-6 rounded-2xl hover:bg-club-o-orange transition-all duration-200 flex items-center justify-center space-x-2"
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 8px 25px rgba(73, 40, 132, 0.3)'
            }}
            whileTap={{ scale: 0.98 }}
            data-testid="subscription-arrow-button"
          >
            <ArrowRightIcon className="w-5 h-5" strokeWidth={2} />
            <span>Souscription abonnement</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default GroupIntegrationSuccessScreen;