import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  ChartBarIcon,
  UsersIcon,
  CpuChipIcon,
  CheckIcon,
  CurrencyDollarIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";
import clubOLogoUrl from '@assets/LOGO O 2025_Plan de travail 1 copie copy 16_1755430926169.png';
import roiBackgroundUrl from '@assets/10_1755430177959.png';
import teamBackgroundUrl from '@assets/11_1755430285903.png';
import aiBackgroundUrl from '@assets/12_1755430410343.png';



const PromisesProScreen = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slides = [
    {
      id: 'roi',
      title: 'ROI Immédiat',
      description: 'Réduisez vos coûts opérationnels de jusqu\'à 40% dès le premier mois d\'utilisation',
      icon: ChartBarIcon,
      gradient: 'from-purple-600 to-purple-800',
      metrics: [
        { value: '40%', label: 'Économies' },
        { value: '30j', label: 'ROI Visible' },
        { value: '24/7', label: 'Support' }
      ]
    },
    {
      id: 'equipe',
      title: 'Gestion Équipe',
      description: 'Contrôlez les dépenses par département avec habilitations intelligentes',
      icon: UsersIcon,
      gradient: 'from-blue-600 to-blue-800',
      features: [
        {
          icon: CheckIcon,
          title: 'Contrôles Granulaires',
          description: 'Permissions par employé et département'
        },
        {
          icon: CurrencyDollarIcon,
          title: 'Budgets Intelligents',
          description: 'Allocation et suivi automatisés'
        }
      ],
      metrics: [
        { value: '10', label: 'Sous-comptes' },
        { value: 'Budgets', label: 'Départements' },
        { value: 'Contrôle', label: 'Total' }
      ]
    },
    {
      id: 'ia',
      title: 'IA Business',
      description: 'L\'intelligence artificielle analyse vos habitudes d\'achat et optimise automatiquement vos dépenses',
      icon: CpuChipIcon,
      gradient: 'from-orange-600 to-orange-800',
      stats: [
        { value: '85%', label: 'Prédictions exactes' },
        { value: '10h', label: 'Économisées/semaine' }
      ]
    }
  ];

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  const handleStartNow = () => {
    console.log("Démarrer maintenant - Club O Business");
  };

  const handleLearnMore = () => {
    console.log("En savoir plus - Club O Business");
  };

  return (
    <div className="min-h-screen bg-gray-300 relative overflow-hidden flex flex-col" data-testid="promises-pro-screen">
      {/* Images d'arrière-plan pleine page pour chaque slide */}
      {slides.map((slide, index) => (
        <div
          key={`bg-${slide.id}`}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: slide.id === 'roi' ? `url(${roiBackgroundUrl})` :
                           slide.id === 'equipe' ? `url(${teamBackgroundUrl})` :
                           slide.id === 'ia' ? `url(${aiBackgroundUrl})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 1
          }}
        >
          <div className="absolute inset-0 bg-gray-900/90 backdrop-blur-[1px]"></div>
        </div>
      ))}
      {/* Header avec logo */}
      <header className="text-center py-4 relative z-20 mt-[22px] mb-[22px]">
        <motion.div 
          className="relative inline-block mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.2, 
            ease: "easeOut",
            type: "spring",
            stiffness: 100,
            damping: 10
          }}
        >
          <motion.img 
            src={clubOLogoUrl} 
            alt="Logo Club O 2025 Business" 
            className="h-24 object-contain mx-auto transform" 
            style={{ scale: 1.5 }}
            animate={{
              scale: [1.5, 1.6, 1.5]
            }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        </motion.div>
        
        <motion.h1 
          className="font-manrope font-bold text-2xl md:text-3xl text-white mb-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >Business</motion.h1>
        
        <motion.p 
          className="font-inter text-white text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >Solutions adaptées pour votre entreprise</motion.p>
      </header>
      {/* Slider Container */}
      <main className="flex-1 flex items-center justify-center px-4 relative z-20">
        <div className="w-full max-w-2xl">
          
          {/* Slides */}
          <div className="relative h-[500px] md:h-[600px]">
            {slides.map((slide, index) => (
              <motion.div
                key={slide.id}
                className={`absolute inset-0 flex flex-col items-center text-center ${
                  index === currentSlide ? 'block' : 'hidden'
                }`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: index === currentSlide ? 1 : 0,
                  x: index === currentSlide ? 0 : 50
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}

              >
                
                {/* Icône principale */}
                <motion.div 
                  className="w-32 h-32 mx-auto mb-6 rounded-full bg-gray-50 flex items-center justify-center relative z-10"
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(236, 104, 31, 0.4)',
                      '0 0 0 20px rgba(236, 104, 31, 0)',
                      '0 0 0 0 rgba(236, 104, 31, 0.4)'
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <slide.icon className="w-16 h-16 text-club-o-orange" strokeWidth={1.5} />
                </motion.div>

                {/* Contenu du slide */}
                <div className="max-w-2xl px-4 relative z-10">
                  <h2 className="font-manrope font-bold text-3xl md:text-4xl text-white mb-4">
                    {slide.title}
                  </h2>
                  <p className="font-inter text-lg text-white mb-6 max-w-lg mx-auto">
                    {slide.description}
                  </p>

                  {/* Métriques pour ROI */}
                  {slide.id === 'roi' && slide.metrics && (
                    <div className="grid grid-cols-3 gap-4">
                      {slide.metrics.map((metric, i) => (
                        <motion.div
                          key={i}
                          className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-club-o-orange hover:shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-2xl md:text-3xl font-bold text-club-o-orange">
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-700 mt-1">
                            {metric.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Content pour Équipe */}
                  {slide.id === 'equipe' && (
                    <div className="space-y-6">
                      
                      {/* Métriques pour Équipe */}
                      {slide.metrics && (
                        <div className="grid grid-cols-3 gap-4">
                          {slide.metrics.map((metric, i) => (
                            <motion.div
                              key={i}
                              className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-club-o-orange hover:shadow-lg transition-all duration-300"
                              whileHover={{ scale: 1.02 }}
                            >
                              <div className="text-2xl md:text-3xl font-bold text-club-o-orange">
                                {metric.value}
                              </div>
                              <div className="text-sm text-gray-700 mt-1">
                                {metric.label}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {/* Features pour Équipe */}
                      {slide.features && (
                        <div className="space-y-4">
                          {slide.features.map((feature, i) => (
                            <motion.div
                              key={i}
                              className="bg-white border border-gray-200 rounded-xl p-6 text-left hover:border-club-o-orange hover:shadow-lg transition-all duration-300"
                              whileHover={{ scale: 1.02 }}
                            >
                              <div className="flex items-center space-x-4">
                                <feature.icon className="w-8 h-8 text-club-o-orange" strokeWidth={1.5} />
                                <div>
                                  <h3 className="font-semibold text-club-o-orange">
                                    {feature.title}
                                  </h3>
                                  <p className="text-sm text-gray-700">
                                    {feature.description}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Stats pour IA */}
                  {slide.id === 'ia' && slide.stats && (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6">
                        <div className="grid grid-cols-2 gap-6">
                          {slide.stats.map((stat, i) => (
                            <div key={i} className="text-center">
                              <div className="text-3xl font-bold text-club-o-orange">
                                {stat.value}
                              </div>
                              <div className="text-sm text-gray-700 mt-1">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Message IA adaptive */}
                      <div className="flex items-center justify-center space-x-4 text-sm text-white">
                        <SparklesIcon className="w-5 h-5 text-club-o-orange" strokeWidth={1.5} />
                        <span>IA adaptive qui apprend de vos préférences</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center space-x-3 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleSlideChange(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-club-o-orange scale-125'
                    : 'bg-club-o-purple opacity-40'
                }`}
                data-testid={`pagination-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </main>
      {/* Footer Actions */}
      <footer className="text-center space-y-3 py-6 relative z-20">
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.button
            onClick={handleStartNow}
            className="bg-club-o-purple text-white font-inter font-semibold px-8 py-3 rounded-xl transition-all duration-200 hover:bg-club-o-orange flex-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="start-now-button"
          >
            Démarrer maintenant
          </motion.button>
          <motion.button
            onClick={handleLearnMore}
            className="bg-club-o-orange text-white font-inter font-semibold px-8 py-3 rounded-xl transition-all duration-200 hover:bg-club-o-purple flex-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="learn-more-button"
          >
            En savoir plus
          </motion.button>
        </motion.div>
        
        <motion.p 
          className="font-inter text-sm text-white mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          À partir de 25 000 FCFA/mois • Support dédié 24/7
        </motion.p>
      </footer>
    </div>
  );
};

export default PromisesProScreen;