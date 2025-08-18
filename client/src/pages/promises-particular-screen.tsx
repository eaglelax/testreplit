import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BanknotesIcon,
  CpuChipIcon,
  UserGroupIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { CheckIcon } from '@heroicons/react/24/solid';
import clubOLogoUrl from '@assets/LOGO O 2025_Plan de travail 1 copie copy 6_1755414254711.png';
import economiesBackgroundMobileUrl from '@assets/generated_images/Money_savings_background_illustration_14d676da.png';
import economiesBackgroundTabletUrl from '@assets/generated_images/Money_savings_background_illustration_14d676da.png';
import economiesBackgroundDesktopUrl from '@assets/generated_images/Money_savings_background_illustration_14d676da.png';
import iaBackgroundMobileUrl from '@assets/generated_images/AI_technology_background_illustration_68170985.png';
import iaBackgroundTabletUrl from '@assets/generated_images/AI_technology_background_illustration_68170985.png';
import iaBackgroundDesktopUrl from '@assets/generated_images/AI_technology_background_illustration_68170985.png';
import familleBackgroundMobileUrl from '@assets/generated_images/Family_protection_background_illustration_c4e1c17b.png';
import familleBackgroundTabletUrl from '@assets/generated_images/Family_protection_background_illustration_c4e1c17b.png';
import familleBackgroundDesktopUrl from '@assets/generated_images/Family_protection_background_illustration_c4e1c17b.png';

const PromisesParticularScreen = () => {
  // Gestion des étapes via URL params
  const getStepFromURL = (): number => {
    const params = new URLSearchParams(window.location.search);
    const stepParam = params.get('step');
    const step = stepParam ? parseInt(stepParam, 10) : 1;
    return Math.max(1, Math.min(3, step)) - 1; // Convertir en index 0-2
  };
  
  const [currentSlide, setCurrentSlide] = useState(getStepFromURL());
  const totalSlides = 3;

  // Écouter les changements d'URL pour mettre à jour la slide
  useEffect(() => {
    const handleUrlChange = () => {
      const newSlide = getStepFromURL();
      if (newSlide !== currentSlide) {
        setCurrentSlide(newSlide);
      }
    };

    window.addEventListener('popstate', handleUrlChange);
    handleUrlChange(); // Vérifier au montage
    
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, [currentSlide]);

  // Auto-advance slides (désactivé quand navigation manuelle via URL)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasStepParam = params.get('step');
    
    if (!hasStepParam) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 5000);

      return () => clearInterval(interval);
    }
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
          <div className="flex items-center">
            <img 
              src={clubOLogoUrl} 
              alt="Logo Club O" 
              className="h-8 object-contain"
            />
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
                    

                  </div>
                  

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
      {/* Progress bar with steps */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-full max-w-md px-8">
        <div className="flex justify-between items-center mb-2">
          <div className="flex space-x-2 flex-1">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <div 
                key={index}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  index <= currentSlide ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-white/80 text-center">
          Étape {currentSlide + 1} sur {totalSlides}
        </p>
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