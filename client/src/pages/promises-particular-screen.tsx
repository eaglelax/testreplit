import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BanknotesIcon,
  CpuChipIcon,
  UserGroupIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { CheckIcon } from '@heroicons/react/24/solid';
import clubOLogoUrl from '@assets/LOGO O 2025_Plan de travail 1 copie copy 12_1755421580168.png';
import economiesBackgroundMobileUrl from '@assets/economies_mobile_optimized.png';
import economiesBackgroundTabletUrl from '@assets/economies_tablet_optimized.png';
import economiesBackgroundDesktopUrl from '@assets/economies_desktop_optimized.png';
import iaBackgroundMobileUrl from '@assets/ia_mobile_optimized.png';
import iaBackgroundTabletUrl from '@assets/ia_tablet_optimized.png';
import iaBackgroundDesktopUrl from '@assets/ia_desktop_optimized.png';
import familleBackgroundMobileUrl from '@assets/famille_mobile_optimized.png';
import familleBackgroundTabletUrl from '@assets/famille_tablet_optimized.png';
import familleBackgroundDesktopUrl from '@assets/famille_desktop_optimized.png';

const PromisesParticularScreen = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slides = [
    {
      id: 'economies',
      title: 'Économisez jusqu\'à 50%',
      description: 'Profitez de réductions exclusives chez tous nos partenaires. Plus vous utilisez Club O, plus vous économisez.',
      icon: BanknotesIcon,
      gradient: 'from-club-o-purple to-purple-800',
      badge: '-50%',
      badgeColor: 'bg-club-o-orange',
      backgroundImage: {
        mobile: economiesBackgroundMobileUrl,
        tablet: economiesBackgroundTabletUrl,
        desktop: economiesBackgroundDesktopUrl
      }
    },
    {
      id: 'ia',
      title: 'Intelligence Artificielle',
      description: 'Notre IA apprend de vos habitudes pour vous proposer les meilleures offres au bon moment.',
      icon: CpuChipIcon,
      gradient: 'from-club-o-orange to-orange-700',
      badge: 'IA',
      badgeColor: 'bg-white text-club-o-orange',
      backgroundImage: {
        mobile: iaBackgroundMobileUrl,
        tablet: iaBackgroundTabletUrl,
        desktop: iaBackgroundDesktopUrl
      }
    },
    {
      id: 'famille',
      title: 'Pour Toute la Famille',
      description: 'Créez des profils pour chaque membre et gérez les avantages de toute la famille depuis un seul compte.',
      icon: UserGroupIcon,
      gradient: 'from-blue-500 to-blue-700',
      badge: null,
      badgeColor: '',
      backgroundImage: {
        mobile: familleBackgroundMobileUrl,
        tablet: familleBackgroundTabletUrl,
        desktop: familleBackgroundDesktopUrl
      }
    }
  ];

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  const handleContinue = () => {
    console.log('Continuer vers la prochaine étape');
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden" data-testid="promises-particular-screen">
      {/* Header avec logo Club O */}
      <header className="absolute top-0 left-0 right-0 z-10 p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 relative">
              <img 
                src={clubOLogoUrl} 
                alt="Logo Club O" 
                className="w-full h-full object-contain"
              />
              <motion.div 
                className="absolute -bottom-1 -right-1 w-3 h-3 bg-club-o-orange rounded-full"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 4,
                  ease: "linear",
                  repeat: Infinity
                }}
              />
            </div>
            <span className="font-manrope font-bold text-lg text-club-o-purple">leclub</span>
          </div>
          <div className="text-gray-500 font-inter text-sm">1/3</div>
        </div>
      </header>
      {/* Slides Container */}
      <div className="h-screen overflow-hidden">
        <motion.div 
          className="flex h-full"
          animate={{ x: -currentSlide * 100 + '%' }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`min-w-full h-full bg-gradient-to-br ${slide.gradient} flex flex-col items-center justify-center text-center px-8 relative overflow-hidden`}
            >
              {/* Image de fond en filigrane responsive */}
              <div 
                className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${
                    typeof slide.backgroundImage === 'object' 
                      ? slide.backgroundImage.mobile 
                      : slide.backgroundImage
                  })`,
                  filter: 'blur(1px)'
                }}
              />
              {/* Images responsives pour tablet et desktop */}
              {typeof slide.backgroundImage === 'object' && (
                <>
                  <div 
                    className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat hidden sm:block md:hidden"
                    style={{
                      backgroundImage: `url(${slide.backgroundImage.tablet})`,
                      filter: 'blur(1px)'
                    }}
                  />
                  <div 
                    className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat hidden md:block"
                    style={{
                      backgroundImage: `url(${slide.backgroundImage.desktop})`,
                      filter: 'blur(1px)'
                    }}
                  />
                </>
              )}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ 
                  opacity: currentSlide === index ? 1 : 0,
                  y: currentSlide === index ? 0 : 30
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center relative z-10"
              >
                {/* Icône avec badge */}
                <div className="relative mb-8">
                  <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 relative">
                    <slide.icon className="w-16 h-16 text-white" strokeWidth={1.5} />
                    
                    {/* Animations orbitales pour IA */}
                    {slide.id === 'ia' && (
                      <>
                        <motion.div 
                          className="absolute w-4 h-4 bg-white rounded-full opacity-80"
                          animate={{
                            rotate: [0, 360]
                          }}
                          transition={{
                            duration: 4,
                            ease: "linear",
                            repeat: Infinity
                          }}
                          style={{
                            transformOrigin: '50% 60px'
                          }}
                        />
                        <motion.div 
                          className="absolute w-3 h-3 bg-white rounded-full opacity-60"
                          animate={{
                            rotate: [0, 360]
                          }}
                          transition={{
                            duration: 6,
                            ease: "linear",
                            repeat: Infinity,
                            delay: -2
                          }}
                          style={{
                            transformOrigin: '50% 45px'
                          }}
                        />
                      </>
                    )}
                  </div>
                  
                  {/* Badge pour économies */}
                  {slide.badge && (
                    <motion.div 
                      className={`absolute -top-2 -right-2 ${slide.badgeColor} text-white px-3 py-1 rounded-full font-bold text-sm`}
                      animate={{
                        scale: [1, 1.1, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity
                      }}
                    >
                      {slide.badge}
                    </motion.div>
                  )}

                  {/* Shield pour famille */}
                  {slide.id === 'famille' && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-8 h-8 bg-club-o-purple rounded-md flex items-center justify-center">
                        <ShieldCheckIcon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  )}
                </div>
                
                <h2 className="font-manrope font-bold text-3xl text-white mb-4">
                  {slide.title}
                </h2>
                <p className="font-inter text-lg text-white text-opacity-90 max-w-sm leading-relaxed">
                  {slide.description}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
      {/* Pagination dots */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3 mt-[20px] mb-[20px]">
        {Array.from({ length: totalSlides }).map((_, index) => (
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
      {/* CTA Button */}
      <div className="absolute bottom-6 left-6 right-6">
        <motion.button
          onClick={handleContinue}
          className="w-full bg-club-o-purple text-white font-inter font-semibold py-4 rounded-xl transition-all duration-200 hover:bg-purple-700"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="continue-button"
        >
          Continuer
        </motion.button>
      </div>
    </div>
  );
};

export default PromisesParticularScreen;