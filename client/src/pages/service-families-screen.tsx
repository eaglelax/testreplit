import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowRightIcon
} from "@heroicons/react/24/outline";

interface ServiceFamily {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  savings: string;
  partners: string;
  category: 'sensoriel' | 'utilitaire' | 'premium';
}

type FilterType = 'all' | 'sensoriel' | 'utilitaire' | 'premium';

const ServiceFamiliesScreen = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceFamilies: ServiceFamily[] = [
    {
      id: 'restauration',
      title: 'Restauration',
      description: 'Restaurants, réservations instantanées avec tarifs négociés',
      icon: 'fas fa-utensils',
      color: '#E94B0D', // Pantone 7625 C - Rouge-orangé vif
      savings: '-50%',
      partners: '45+ restaurants',
      category: 'sensoriel'
    },
    {
      id: 'hebergement',
      title: 'Hébergement',
      description: 'Hôtels premium avec tickets disponibles 30 jours',
      icon: 'fas fa-bed',
      color: '#00A3E0', // Pantone 2995 C - Bleu clair
      savings: '-30%',
      partners: '30+ hôtels',
      category: 'premium'
    },
    {
      id: 'supermarche',
      title: 'Supermarché & Marché',
      description: 'Courses optimisées avec livraison domicile ou point relais',
      icon: 'fas fa-shopping-cart',
      color: '#00B04F', // Pantone 361 C - Vert vif
      savings: '-50%',
      partners: '85+ enseignes',
      category: 'utilitaire'
    },
    {
      id: 'beaute',
      title: 'Bien-être & Beauté',
      description: 'Salons beauté, spas et salles de sport avec réservations',
      icon: 'fas fa-spa',
      color: '#8B5CF6', // Pantone 2572 C - Violet doux
      savings: '-40%',
      partners: '40+ centres',
      category: 'sensoriel'
    },
    {
      id: 'bynight',
      title: 'By Night',
      description: 'Bars, cafés et clubs avec réservations VIP',
      icon: 'fas fa-cocktail',
      color: '#003F7F', // Pantone 2746 C - Bleu profond
      savings: '-35%',
      partners: '25+ établissements',
      category: 'premium'
    },
    {
      id: 'construction',
      title: 'Construction / Matériaux',
      description: 'Matériaux BTP et services construction professionnels',
      icon: 'fas fa-hammer',
      color: '#FF8C00', // Pantone 1375 C - Orange
      savings: '-20%',
      partners: '15+ fournisseurs',
      category: 'utilitaire'
    },
    {
      id: 'automobile',
      title: 'Automobile',
      description: 'Entretien, réparations et pièces détachées auto',
      icon: 'fas fa-car',
      color: '#6C757D', // Pantone 430 C - Gris métal
      savings: '-25%',
      partners: '20+ garages',
      category: 'utilitaire'
    },
    {
      id: 'electromenager',
      title: 'Électroménager',
      description: 'Appareils électroménagers neufs et reconditionnés',
      icon: 'fas fa-plug',
      color: '#5A7C8A', // Pantone 7546 C - Bleu-gris
      savings: '-30%',
      partners: '12+ magasins',
      category: 'utilitaire'
    },
    {
      id: 'mode',
      title: 'Vêtements / Mode',
      description: 'Collections tendance et vêtements lifestyle',
      icon: 'fas fa-tshirt',
      color: '#E91E63', // Pantone 213 C - Rose vif
      savings: '-40%',
      partners: '35+ boutiques',
      category: 'utilitaire'
    },
    {
      id: 'events',
      title: 'Événementiel',
      description: 'Événements, spectacles, concerts et cinéma',
      icon: 'fas fa-calendar-alt',
      color: '#FFC107', // Pantone 1235 C - Jaune lumineux
      savings: '-25%',
      partners: '50+ événements',
      category: 'premium'
    }
  ];

  const filteredServices = serviceFamilies.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || service.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleJoinClub = () => {
    console.log('Rejoindre le Club');
  };

  const handleExploreService = (serviceId: string) => {
    console.log('Explorer service:', serviceId);
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
      data-testid="service-families-screen"
    >
      {/* Header Mobile-First avec Hero Section */}
      <motion.header 
        className="relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="px-4 py-6 sm:px-6 sm:py-8">
          {/* Logo et Navigation - Mobile optimisé */}
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
                style={{ background: '#492884' }}
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white relative">
                  <div 
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1"
                    style={{ background: '#EC681F' }}
                  ></div>
                </div>
              </div>
              <span className="text-white text-lg sm:text-xl font-bold">leclub</span>
            </div>
            <button 
              className="text-white hover:text-gray-300 transition-colors p-2"
              data-testid="button-close"
            >
              <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          
          {/* Hero Content - Mobile-First */}
          <div className="text-center mb-12 sm:mb-16">
            <motion.h1 
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 px-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Découvrez nos services
            </motion.h1>
            <motion.p 
              className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto px-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              10 familles de services pour optimiser votre quotidien et réaliser des économies
            </motion.p>
            
            {/* Métriques d'économies - Mobile Stack */}
            <motion.div 
              className="grid grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-4 max-w-sm sm:max-w-2xl mx-auto px-4 relative"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div 
                className="rounded-xl sm:rounded-2xl p-3 sm:p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2" style={{ color: '#EC681F' }}>-50%</div>
                <div className="text-xs sm:text-sm text-gray-600">Économies</div>
              </div>
              <div 
                className="rounded-xl sm:rounded-2xl p-3 sm:p-6 transition-all duration-300 hover:scale-105 relative"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2" style={{ color: '#EC681F' }}>120+</div>
                <div className="text-xs sm:text-sm text-gray-600">Partenaires</div>
                
                {/* Preview économies - Cercle orange centré sous cette carte */}
                <motion.div 
                  className="absolute -bottom-12 sm:-bottom-14 left-1/2 transform -translate-x-1/2 rounded-full shadow-xl z-40 w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center mt-[-23px] mb-[-23px] pt-[2px] pb-[2px] ml-[1px] mr-[1px]"
                  style={{ 
                    background: 'linear-gradient(135deg, #EC681F, #FF8A4C)',
                    boxShadow: '0 8px 25px rgba(236, 104, 31, 0.4)'
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <div className="text-xs text-white text-center opacity-80 leading-tight mb-0.5">Économies</div>
                  <motion.div 
                    className="text-xs sm:text-sm font-bold text-white text-center leading-tight"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    2.5k FCFA
                  </motion.div>
                  <div className="text-xs text-white opacity-60 text-center leading-tight">/mois</div>
                </motion.div>
              </div>
              <div 
                className="rounded-xl sm:rounded-2xl p-3 sm:p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2" style={{ color: '#EC681F' }}>2.5k</div>
                <div className="text-xs sm:text-sm text-gray-600">FCFA/mois</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>
      {/* Section principale Mobile-First */}
      <main className="relative">
        <div className="bg-white min-h-screen">
          <div className="px-4 py-4 sm:px-6 sm:py-8">
            
            {/* Barre de recherche et filtres - Mobile optimisé */}
            <div className="sticky top-0 z-10 bg-white pb-4 sm:pb-6 mb-6 sm:mb-8 border-b border-gray-100">
              {/* Search Bar Mobile */}
              <div className="relative mb-4 sm:mb-6">
                <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 pl-10 sm:pl-12 rounded-xl sm:rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none border-2 border-transparent focus:border-club-o-purple focus:ring-2 focus:ring-purple-100 transition-all duration-300 text-sm sm:text-base"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)'
                  }}
                  data-testid="input-search"
                />
                <MagnifyingGlassIcon className="w-4 h-4 sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              
              {/* Filtres par catégorie Mobile - Horizontal scroll */}
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                {[
                  { id: 'all', label: 'Tous' },
                  { id: 'sensoriel', label: 'Sensoriel' },
                  { id: 'utilitaire', label: 'Utilitaire' },
                  { id: 'premium', label: 'Premium' }
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id as FilterType)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm font-medium border-2 transition-all duration-300 whitespace-nowrap ${
                      activeFilter === filter.id
                        ? 'text-white border-club-o-purple'
                        : 'text-gray-700 border-gray-200 hover:border-club-o-purple hover:bg-purple-50'
                    }`}
                    style={{
                      backgroundColor: activeFilter === filter.id ? '#492884' : 'rgba(255, 255, 255, 0.9)',
                      borderColor: activeFilter === filter.id ? '#492884' : 'rgba(73, 40, 132, 0.1)'
                    }}
                    data-testid={`filter-${filter.id}`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid des services Mobile-First - 2 par ligne */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-32 sm:mb-20">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className="bg-white rounded-xl sm:rounded-3xl p-3 sm:p-6 shadow-lg border-2 border-transparent hover:border-club-o-purple hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`service-card-${service.id}`}
                >
                  <div className="flex items-start justify-between mb-2 sm:mb-4">
                    <div 
                      className="w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg sm:rounded-xl text-white flex-shrink-0"
                      style={{ backgroundColor: service.color }}
                    >
                      <i className={`${service.icon} text-sm sm:text-xl`}></i>
                    </div>
                    <div 
                      className="text-white text-xs font-bold px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full"
                      style={{ 
                        background: `linear-gradient(135deg, #EC681F, #FF8A4C)`,
                        boxShadow: '0 2px 4px rgba(236, 104, 31, 0.3)'
                      }}
                    >
                      {service.savings}
                    </div>
                  </div>
                  
                  <h3 className="text-sm sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2 leading-tight">{service.title}</h3>
                  <p className="text-gray-600 mb-2 sm:mb-4 text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
                    <div className="text-xs text-gray-500 flex items-center">
                      <i className="fas fa-store mr-1"></i>
                      <span className="truncate">{service.partners}</span>
                    </div>
                    <button 
                      onClick={() => handleExploreService(service.id)}
                      className="text-purple-600 hover:text-purple-800 font-medium text-xs flex items-center justify-start sm:justify-center transition-colors group-hover:translate-x-1 duration-300 flex-shrink-0 mt-1 sm:mt-0"
                      data-testid={`button-explore-${service.id}`}
                    >
                      Explorer <ArrowRightIcon className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
      {/* CTA Flottant Mobile-First */}
      <motion.div 
        className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-1/2 sm:right-auto sm:transform sm:-translate-x-1/2 z-50"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <button 
          onClick={handleJoinClub}
          className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-white font-bold text-base sm:text-lg flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1"
          style={{ 
            background: 'linear-gradient(135deg, #492884, #5D3A9A)',
            boxShadow: '0 10px 25px rgba(73, 40, 132, 0.4)'
          }}
          data-testid="button-join-club"
        >
          <span>Rejoindre le Club</span>
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4" />
          </div>
        </button>
      </motion.div>
      {/* FontAwesome CSS */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
      {/* Custom Mobile Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 640px) {
          .service-card {
            min-height: 180px;
          }
          .metric-card {
            min-height: 80px;
          }
        }
        `
      }} />
    </div>
  );
};

export default ServiceFamiliesScreen;