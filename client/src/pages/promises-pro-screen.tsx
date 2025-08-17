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
import clubOLogoUrl from '@assets/LOGO O 2025_Plan de travail 1 copie copy 15_1755424395837.png';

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
      title: 'Gestion d\'Équipe',
      description: 'Gérez les accès, budgets et permissions de votre équipe avec simplicité et contrôle',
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
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 relative overflow-hidden flex flex-col" data-testid="promises-pro-screen">
      
      {/* Header avec logo */}
      <header className="text-center py-8 relative z-10">
        <motion.div 
          className="relative inline-block mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-club-o-purple flex items-center justify-center relative">
            <img 
              src={clubOLogoUrl} 
              alt="Logo Club O" 
              className="w-8 h-8 object-contain filter brightness-0 invert"
            />
            <motion.div 
              className="absolute w-1 h-1 bg-club-o-orange rounded-full"
              animate={{
                rotate: [0, 360]
              }}
              transition={{
                duration: 4,
                ease: "linear",
                repeat: Infinity
              }}
              style={{
                transformOrigin: '50% 30px'
              }}
            />
          </div>
        </motion.div>
        
        <motion.h1 
          className="font-manrope font-bold text-2xl md:text-3xl text-club-o-purple mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Club O Business
        </motion.h1>
        
        <motion.p 
          className="font-inter text-gray-600 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Solutions intelligentes pour votre entreprise
        </motion.p>
      </header>

      {/* Slider Container */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          
          {/* Slides */}
          <div className="relative h-[500px] md:h-[600px]">
            {slides.map((slide, index) => (
              <motion.div
                key={slide.id}
                className={`absolute inset-0 flex flex-col items-center text-center justify-center space-y-8 ${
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
                <div className="relative">
                  <motion.div 
                    className="w-32 h-32 mx-auto rounded-full bg-gray-50 flex items-center justify-center mb-6"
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
                </div>

                {/* Contenu du slide */}
                <div className="space-y-6">
                  <h2 className="font-manrope font-bold text-3xl md:text-4xl text-club-o-purple">
                    {slide.title}
                  </h2>
                  <p className="font-inter text-lg text-gray-700 max-w-lg mx-auto">
                    {slide.id === 'roi' && (
                      <>
                        Réduisez vos coûts opérationnels de{' '}
                        <span className="text-club-o-orange font-bold">jusqu'à 40%</span>{' '}
                        dès le premier mois d'utilisation
                      </>
                    )}
                    {slide.id === 'equipe' && (
                      <>
                        Gérez les accès, budgets et permissions de votre équipe avec{' '}
                        <span className="text-club-o-orange font-bold">simplicité et contrôle</span>
                      </>
                    )}
                    {slide.id === 'ia' && (
                      <>
                        L'intelligence artificielle analyse vos habitudes d'achat et{' '}
                        <span className="text-club-o-orange font-bold">optimise automatiquement</span>{' '}
                        vos dépenses
                      </>
                    )}
                  </p>

                  {/* Métriques pour ROI */}
                  {slide.id === 'roi' && slide.metrics && (
                    <div className="grid grid-cols-3 gap-4 mt-8">
                      {slide.metrics.map((metric, i) => (
                        <motion.div
                          key={i}
                          className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-club-o-purple hover:shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-2xl md:text-3xl font-bold text-club-o-orange">
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            {metric.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Features pour Équipe */}
                  {slide.id === 'equipe' && slide.features && (
                    <div className="space-y-4 mt-8">
                      {slide.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          className="bg-white border border-gray-200 rounded-xl p-6 text-left hover:border-club-o-purple hover:shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="flex items-center space-x-4">
                            <feature.icon className="w-8 h-8 text-club-o-purple" strokeWidth={1.5} />
                            <div>
                              <h3 className="font-semibold text-club-o-purple">
                                {feature.title}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Stats pour IA */}
                  {slide.id === 'ia' && slide.stats && (
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mt-8">
                      <div className="grid grid-cols-2 gap-6">
                        {slide.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="text-3xl font-bold text-club-o-orange">
                              {stat.value}
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Message IA adaptive */}
                  {slide.id === 'ia' && (
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 mt-6">
                      <SparklesIcon className="w-5 h-5 text-club-o-orange" strokeWidth={1.5} />
                      <span>IA adaptive qui apprend de vos préférences</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center space-x-3 mt-12">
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
      <footer className="text-center space-y-4 py-8 relative z-10">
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
          className="font-inter text-sm text-gray-500 mt-6"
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