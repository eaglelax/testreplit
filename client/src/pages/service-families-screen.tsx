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
      description: 'Réservez dans les meilleurs restaurants d\'Abidjan avec des tarifs préférentiels',
      icon: 'fas fa-utensils',
      color: '#701C28',
      savings: '-40%',
      partners: '45+ restaurants',
      category: 'sensoriel'
    },
    {
      id: 'supermarche',
      title: 'Supermarché & Marché',
      description: 'Vos courses quotidiennes optimisées avec livraison et prix négociés',
      icon: 'fas fa-shopping-cart',
      color: '#2E5E4E',
      savings: '-30%',
      partners: '20+ enseignes',
      category: 'utilitaire'
    },
    {
      id: 'hebergement',
      title: 'Hôtels & Hébergement',
      description: 'Séjours premium dans les meilleurs établissements de la région',
      icon: 'fas fa-bed',
      color: '#1A2B4C',
      savings: '-25%',
      partners: '15+ hôtels',
      category: 'premium'
    },
    {
      id: 'bynight',
      title: 'By Night',
      description: 'Bars, cafés et clubs avec réservations VIP et tarifs négociés',
      icon: 'fas fa-cocktail',
      color: '#8B00B7',
      savings: '-35%',
      partners: '25+ établissements',
      category: 'sensoriel'
    },
    {
      id: 'events',
      title: 'Events & Cinéma',
      description: 'Spectacles, concerts et séances cinéma avec billets préférentiels',
      icon: 'fas fa-film',
      color: '#D4AF37',
      savings: '-45%',
      partners: '50+ événements/mois',
      category: 'premium'
    },
    {
      id: 'construction',
      title: 'Construction & Matériaux',
      description: 'Matériaux de construction et services BTP avec tarifs professionnels',
      icon: 'fas fa-hammer',
      color: '#264653',
      savings: '-20%',
      partners: '12+ fournisseurs',
      category: 'utilitaire'
    },
    {
      id: 'automobile',
      title: 'Automobile',
      description: 'Pièces détachées, entretien et services automobiles à prix négociés',
      icon: 'fas fa-car',
      color: '#AF1E2D',
      savings: '-25%',
      partners: '18+ garages',
      category: 'utilitaire'
    },
    {
      id: 'electromenager',
      title: 'Électroménager',
      description: 'Appareils électroménagers neufs et reconditionnés avec garantie',
      icon: 'fas fa-bolt',
      color: '#264653',
      savings: '-30%',
      partners: '8+ magasins',
      category: 'utilitaire'
    },
    {
      id: 'mode',
      title: 'Mode & Vêtements',
      description: 'Collections tendance et basiques mode avec personal shopping',
      icon: 'fas fa-tshirt',
      color: '#185B57',
      savings: '-40%',
      partners: '22+ boutiques',
      category: 'sensoriel'
    },
    {
      id: 'beaute',
      title: 'Beauté & Bien-être',
      description: 'Salons, spas et centres de bien-être avec forfaits privilégiés',
      icon: 'fas fa-spa',
      color: '#EC4899',
      savings: '-35%',
      partners: '16+ centres',
      category: 'sensoriel'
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
      style={{ backgroundColor: '#1C1636' }}
      data-testid="service-families-screen"
    >
      {/* Header avec Hero Section */}
      <motion.header 
        className="relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Logo et Navigation */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: '#492884' }}
              >
                <div className="w-6 h-6 rounded-full border-2 border-white relative">
                  <div 
                    className="w-2 h-2 rounded-full absolute -bottom-1 -left-1"
                    style={{ background: '#EC681F' }}
                  ></div>
                </div>
              </div>
              <span className="text-white text-xl font-bold">leclub</span>
            </div>
            <button 
              className="text-white hover:text-gray-300 transition-colors"
              data-testid="button-close"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
          
          {/* Hero Content */}
          <div className="text-center mb-12">
            <motion.h1 
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Découvrez nos services
            </motion.h1>
            <motion.p 
              className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              10 familles de services pour optimiser votre quotidien et réaliser des économies significatives
            </motion.p>
            
            {/* Métriques d'économies */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div 
                className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-3xl font-bold mb-2" style={{ color: '#EC681F' }}>-50%</div>
                <div className="text-sm text-gray-600">Économies moyennes</div>
              </div>
              <div 
                className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-3xl font-bold mb-2" style={{ color: '#EC681F' }}>120+</div>
                <div className="text-sm text-gray-600">Partenaires actifs</div>
              </div>
              <div 
                className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(236, 104, 31, 0.2)'
                }}
              >
                <div className="text-3xl font-bold mb-2" style={{ color: '#EC681F' }}>2.5k</div>
                <div className="text-sm text-gray-600">FCFA économisés/mois</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Section principale */}
      <main className="relative">
        <div className="bg-white min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Barre de recherche et filtres */}
            <div className="sticky top-0 z-10 bg-white pb-6 mb-8 border-b border-gray-100">
              {/* Search Bar */}
              <div className="relative mb-6">
                <input 
                  type="text" 
                  placeholder="Rechercher un service..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none border-2 border-transparent focus:border-club-o-purple focus:ring-4 focus:ring-purple-100 transition-all duration-300"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)'
                  }}
                  data-testid="input-search"
                />
                <MagnifyingGlassIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              
              {/* Filtres par catégorie */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  { id: 'all', label: 'Tous les services' },
                  { id: 'sensoriel', label: 'Sensoriel' },
                  { id: 'utilitaire', label: 'Utilitaire' },
                  { id: 'premium', label: 'Premium' }
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id as FilterType)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all duration-300 ${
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

            {/* Grid des services */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className="bg-white rounded-3xl p-6 shadow-lg border-2 border-transparent hover:border-club-o-purple hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  data-testid={`service-card-${service.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-12 h-12 flex items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: service.color }}
                    >
                      <i className={`${service.icon} text-xl`}></i>
                    </div>
                    <div 
                      className="text-white text-xs font-bold px-3 py-1 rounded-full"
                      style={{ 
                        background: `linear-gradient(135deg, #EC681F, #FF8A4C)`,
                        boxShadow: '0 2px 4px rgba(236, 104, 31, 0.3)'
                      }}
                    >
                      {service.savings}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500 flex items-center">
                      <i className="fas fa-store mr-2"></i>
                      {service.partners}
                    </div>
                    <button 
                      onClick={() => handleExploreService(service.id)}
                      className="text-purple-600 hover:text-purple-800 font-medium text-sm flex items-center transition-colors group-hover:translate-x-1 duration-300"
                      data-testid={`button-explore-${service.id}`}
                    >
                      Explorer <ArrowRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* CTA Flottant */}
      <motion.div 
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <button 
          onClick={handleJoinClub}
          className="px-8 py-4 rounded-2xl text-white font-bold text-lg flex items-center space-x-3 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1"
          style={{ 
            background: 'linear-gradient(135deg, #492884, #5D3A9A)',
            boxShadow: '0 10px 25px rgba(73, 40, 132, 0.4)'
          }}
          data-testid="button-join-club"
        >
          <span>Rejoindre le Club</span>
          <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <ArrowRightIcon className="w-4 h-4" />
          </div>
        </button>
      </motion.div>

      {/* Preview économies en temps réel */}
      <motion.div 
        className="fixed top-20 right-6 bg-white rounded-2xl p-4 shadow-xl border border-orange-200 hidden md:block"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="text-sm text-gray-600 mb-1">Économies simulées</div>
        <motion.div 
          className="text-2xl font-bold"
          style={{ color: '#EC681F' }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          2,500 FCFA
        </motion.div>
        <div className="text-xs text-gray-500">ce mois-ci</div>
      </motion.div>

      {/* FontAwesome CSS */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
    </div>
  );
};

export default ServiceFamiliesScreen;