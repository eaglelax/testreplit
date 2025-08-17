import { motion } from "framer-motion";
import { useEffect } from "react";
import { Zap, Shield, Users } from "lucide-react";
import { 
  SparklesIcon, 
  CheckCircleIcon, 
  ShoppingBagIcon, 
  HomeIcon, 
  BuildingStorefrontIcon, 
  TruckIcon 
} from "@heroicons/react/24/outline";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 12_1755421580168.png";
import welcomeBackgroundMobileUrl from "@assets/welcome_background_mobile.png";
import welcomeBackgroundTabletUrl from "@assets/welcome_background_tablet.png";
import welcomeBackgroundDesktopUrl from "@assets/welcome_background_desktop.png";

const WelcomeScreen = () => {
  // Scroll vers le haut au chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: Zap,
      title: "Économies Instantanées",
      description: "Des remises immédiates sur tous vos achats dans nos milliers de partenaires à travers la Côte d'Ivoire.",
      color: "bg-purple-50",
      iconColor: "text-club-o-purple"
    },
    {
      icon: Shield,
      title: "Sécurité Premium",
      description: "Vos données et paiements sont protégés par les plus hauts standards de sécurité internationale.",
      color: "bg-orange-50",
      iconColor: "text-club-o-orange"
    },
    {
      icon: Users,
      title: "Communauté Exclusive",
      description: "Rejoignez une communauté de membres privilégiés et bénéficiez d'avantages exclusifs.",
      color: "bg-blue-50",
      iconColor: "text-blue-600"
    }
  ];

  const services = [
    { name: "Restauration", discount: "-40% en moyenne", icon: ShoppingBagIcon },
    { name: "Supermarché", discount: "-25% en moyenne", icon: BuildingStorefrontIcon },
    { name: "Hébergement", discount: "-35% en moyenne", icon: HomeIcon },
    { name: "Loisirs", discount: "-30% en moyenne", icon: SparklesIcon }
  ];

  const handleGetStarted = () => {
    console.log("Commencer l'aventure Club O");
  };

  const handleExploreServices = () => {
    console.log("Explorer les services");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 relative overflow-hidden" data-testid="welcome-screen">
      {/* Image de fond en filigrane responsive */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat sm:hidden"
        style={{
          backgroundImage: `url(${welcomeBackgroundMobileUrl})`,
          filter: 'blur(1px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat hidden sm:block md:hidden"
        style={{
          backgroundImage: `url(${welcomeBackgroundTabletUrl})`,
          filter: 'blur(1px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat hidden md:block"
        style={{
          backgroundImage: `url(${welcomeBackgroundDesktopUrl})`,
          filter: 'blur(1px)',
          backgroundSize: 'cover',
          height: '100%',
          width: '100%'
        }}
      />
      {/* Header minimal */}
      <header className="py-8 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            className="w-24 h-24 mx-auto relative"
            animate={{
              y: [0, -6, 0]
            }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity
            }}
            data-testid="club-o-logo"
          >
            <img 
              src={clubOLogoUrl} 
              alt="Logo Club O 2025" 
              className="w-full h-full object-contain scale-150"
            />
          </motion.div>
        </div>
      </header>
      {/* Contenu principal */}
      <main className="container mx-auto px-6 pb-16 relative z-10">
        {/* Titre principal */}
        <section className="text-center pt-[-10px] pb-[-10px] mt-[18px] mb-[18px]">
          <motion.h1 
            className="font-manrope text-4xl md:text-6xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="welcome-title"
          >
            Bienvenue dans le{" "}
            <span className="text-club-o-purple">Club</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="welcome-description"
          >
            Découvrez une nouvelle façon de profiter des meilleurs services en Côte d'Ivoire avec des{" "}
            <span className="text-club-o-orange font-semibold">économies exceptionnelles</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <span className="inline-block bg-club-o-orange text-white px-6 py-3 rounded-full text-sm font-medium mb-6" data-testid="promo-badge">
              Jusqu'à 50% d'économies possible sur vos achats de tous les jours
            </span>
          </motion.div>
        </section>

        {/* Bénéfices */}
        <section className="grid md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="bg-white border border-purple-100 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.2 }}
              data-testid={`benefit-card-${index}`}
            >
              <div className={`w-16 h-16 ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon size={32} className={benefit.iconColor} />
              </div>
              <h3 className="font-manrope text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </section>

        {/* Services populaires */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <motion.h2 
              className="font-manrope text-3xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              data-testid="services-title"
            >
              Nos Services Populaires
            </motion.h2>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              data-testid="services-description"
            >
              Découvrez nos catégories les plus appréciées et commencez à économiser dès aujourd'hui
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                className="bg-white border border-purple-100 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                data-testid={`service-card-${index}`}
              >
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <service.icon className="w-6 h-6 text-club-o-purple" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{service.name}</h4>
                <p className="text-sm text-gray-600">{service.discount}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <motion.div 
            className="bg-white border border-purple-100 rounded-3xl p-8 md:p-10 max-w-4xl mx-auto shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="cta-section"
          >
            <h2 className="font-manrope text-3xl font-bold text-gray-900 mb-4">
              Prêt à commencer votre aventure Club O ?
            </h2>
            <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
              Rejoignez plus de 50,000 membres qui économisent déjà des milliers de FCFA chaque mois sur leurs dépenses quotidiennes.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={handleGetStarted}
                className="w-full md:w-auto bg-club-o-purple hover:bg-club-o-orange text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="cta-primary"
              >
                Commencer maintenant
              </motion.button>
              
              <motion.button
                onClick={handleExploreServices}
                className="w-full md:w-auto bg-transparent border-2 border-club-o-purple text-club-o-purple hover:bg-club-o-purple hover:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="cta-secondary"
              >
                Explorer les services
              </motion.button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-green-500" />
                Aucune carte de crédit requise 
                <span className="mx-2">•</span>
                <CheckCircleIcon className="w-4 h-4 text-green-500" />
                Annulation gratuite à tout moment
              </p>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

export default WelcomeScreen;