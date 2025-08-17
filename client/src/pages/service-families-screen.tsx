import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  BuildingStorefrontIcon,
  ShoppingCartIcon,
  BuildingOfficeIcon,
  MusicalNoteIcon,
  TicketIcon,
  WrenchScrewdriverIcon,
  TruckIcon,
  SparklesIcon,
  CheckCircleIcon
} from "@heroicons/react/24/outline";

interface ServiceFamily {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  savings: string;
  partners: number;
}

const ServiceFamiliesScreen = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceFamilies: ServiceFamily[] = [
    {
      id: 'restauration',
      title: 'Restauration',
      description: 'Restaurants, brasseries, cuisine traditionnelle et moderne',
      icon: BuildingStorefrontIcon,
      color: '#701C28',
      savings: '-50%',
      partners: 120
    },
    {
      id: 'supermarche',
      title: 'Supermarché', 
      description: 'Courses quotidiennes, marchés locaux et épiceries',
      icon: ShoppingCartIcon,
      color: '#2E5E4E',
      savings: '-30%',
      partners: 85
    },
    {
      id: 'hebergement',
      title: 'Hébergement',
      description: 'Hôtels, résidences, maisons d\'hôtes premium',
      icon: BuildingOfficeIcon,
      color: '#1A2B4C',
      savings: '-40%',
      partners: 60
    },
    {
      id: 'bynight',
      title: 'By Night',
      description: 'Bars, clubs, événements nocturnes exclusifs',
      icon: MusicalNoteIcon,
      color: '#8B00B7',
      savings: '-35%',
      partners: 45
    },
    {
      id: 'events',
      title: 'Events & Cinéma',
      description: 'Spectacles, cinémas, événements culturels',
      icon: TicketIcon,
      color: '#D4AF37',
      savings: '-25%',
      partners: 35
    },
    {
      id: 'construction',
      title: 'Construction',
      description: 'Travaux, rénovation, matériaux de construction',
      icon: WrenchScrewdriverIcon,
      color: '#B8860B',
      savings: '-20%',
      partners: 25
    },
    {
      id: 'automobile',
      title: 'Automobile',
      description: 'Entretien, réparations, pièces détachées',
      icon: TruckIcon,
      color: '#2F4F4F',
      savings: '-15%',
      partners: 40
    },
    {
      id: 'mode',
      title: 'Mode & Lifestyle',
      description: 'Vêtements, accessoires, beauté et bien-être',
      icon: SparklesIcon,
      color: '#DA70D6',
      savings: '-25%',
      partners: 55
    }
  ];

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleContinue = () => {
    console.log('Services sélectionnés:', selectedServices);
    // Navigation vers la page suivante
  };

  const handleSkip = () => {
    console.log('Sélection ignorée - continuer avec tous les services');
    // Navigation vers la page suivante avec tous les services
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
      data-testid="service-families-screen"
    >
      {/* Header avec Logo et Simulateur */}
      <motion.header 
        className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Logo Club O */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center relative" style={{ backgroundColor: '#492884' }}>
              <span className="text-white font-manrope font-bold text-xl">O</span>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full" style={{ backgroundColor: '#EC681F' }}></div>
            </div>
            <span className="ml-3 font-manrope font-bold text-2xl" style={{ color: '#492884' }}>leclub</span>
          </div>
          
          {/* Titre */}
          <h1 className="font-manrope font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">
            Découvrez nos familles de services
          </h1>
          
          {/* Simulateur Preview */}
          <motion.div 
            className="bg-gray-50 rounded-2xl p-6 max-w-md mx-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="text-center">
              <div className="text-gray-600 font-inter text-sm mb-2">Économies potentielles</div>
              <motion.div 
                className="text-4xl font-manrope font-bold mb-2"
                style={{ color: '#EC681F' }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                -50%
              </motion.div>
              <div className="text-gray-500 font-inter text-xs">soit ~25 000 FCFA/mois</div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Grille des Familles */}
      <main className="px-4 py-8 pb-32 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviceFamilies.map((service, index) => {
            const IconComponent = service.icon;
            const isSelected = selectedServices.includes(service.id);
            
            return (
              <motion.div
                key={service.id}
                className={`bg-white rounded-2xl p-6 shadow-lg border cursor-pointer relative overflow-hidden transition-all duration-300 ${
                  isSelected 
                    ? 'border-club-o-purple ring-2 ring-purple-100' 
                    : 'border-gray-100 hover:shadow-xl hover:scale-102'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                onClick={() => toggleService(service.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`service-card-${service.id}`}
              >
                {/* Badge économies */}
                <div className="absolute top-4 right-4">
                  <motion.span 
                    className="text-white text-xs font-inter font-medium px-3 py-1 rounded-full"
                    style={{ backgroundColor: '#EC681F' }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {service.savings}
                  </motion.span>
                </div>

                {/* Checkbox de sélection */}
                {isSelected && (
                  <motion.div 
                    className="absolute top-4 left-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircleIcon className="w-6 h-6 text-club-o-purple" />
                  </motion.div>
                )}

                {/* Icône */}
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: service.color, color: 'white' }}
                >
                  <IconComponent className="w-8 h-8" />
                </div>

                {/* Titre */}
                <h3 className="font-manrope font-semibold text-lg text-gray-900 mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-sm text-gray-600 mb-4">
                  {service.description}
                </p>

                {/* Nombre de partenaires */}
                <div className="flex items-center text-sm text-gray-500">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-club-o-purple" />
                  {service.partners}+ partenaires
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Message d'aide */}
        <motion.div 
          className="text-center mt-8 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="text-white opacity-80 font-inter text-sm max-w-md mx-auto">
            Sélectionnez les familles de services qui vous intéressent pour personnaliser votre expérience Club O
          </p>
        </motion.div>
      </main>

      {/* CTA fixe en bas */}
      <motion.div 
        className="fixed bottom-6 left-4 right-4 z-50 max-w-md mx-auto"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-manrope font-semibold text-gray-900">
                {selectedServices.length > 0 
                  ? `${selectedServices.length} service${selectedServices.length > 1 ? 's' : ''} sélectionné${selectedServices.length > 1 ? 's' : ''}`
                  : 'Aucun service sélectionné'
                }
              </div>
              <div className="font-inter text-xs text-gray-500">
                Personnalisez votre parcours
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={handleSkip}
              className="flex-1 py-3 px-4 border border-gray-200 rounded-xl font-inter font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              data-testid="button-skip"
            >
              Tout sélectionner
            </button>
            <motion.button
              onClick={handleContinue}
              className="flex-1 py-3 px-4 text-white rounded-xl font-inter font-semibold transition-all"
              style={{ backgroundColor: '#492884' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-continue"
            >
              Continuer
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ServiceFamiliesScreen;