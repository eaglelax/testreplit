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
      {/* Particules d'arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-1 h-1 bg-club-o-purple rounded-full top-[20%]"
          animate={{
            x: [0, window.innerWidth],
            rotate: [0, 360]
          }}
          transition={{
            duration: 15,
            ease: "linear",
            repeat: Infinity,
            delay: 0
          }}
        />
        <motion.div
          className="absolute w-1 h-1 bg-club-o-orange rounded-full top-[60%]"
          animate={{
            x: [0, window.innerWidth],
            rotate: [0, 360]
          }}
          transition={{
            duration: 12,
            ease: "linear",
            repeat: Infinity,
            delay: 3
          }}
        />
        <motion.div
          className="absolute w-1 h-1 bg-club-o-purple rounded-full top-[40%]"
          animate={{
            x: [0, window.innerWidth],
            rotate: [0, 360]
          }}
          transition={{
            duration: 18,
            ease: "linear",
            repeat: Infinity,
            delay: 6
          }}
        />
      </div>

      {/* Header minimal */}
      <header className="py-6 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            className="w-20 h-20 bg-club-o-purple rounded-full flex items-center justify-center mx-auto relative"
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
            <span className="text-white text-2xl font-bold font-manrope">O</span>
            <motion.div
              className="absolute w-2 h-2 bg-club-o-orange rounded-full bottom-2 left-2"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity
              }}
            />
          </motion.div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="container mx-auto px-6 pb-20 relative z-10">
        {/* Titre principal */}
        <section className="text-center mb-16">
          <motion.h1 
            className="font-manrope text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="welcome-title"
          >
            Bienvenue chez{" "}
            <span className="text-club-o-purple">Club O</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="welcome-description"
          >
            Découvrez une nouvelle façon de profiter des meilleurs services de Côte d'Ivoire avec des{" "}
            <span className="text-club-o-orange font-semibold">économies exceptionnelles</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <span className="inline-block bg-club-o-orange text-white px-4 py-2 rounded-full text-sm font-medium mb-8 flex items-center justify-center gap-2" data-testid="promo-badge">
              <SparklesIcon className="w-4 h-4" />
              Jusqu'à 50% d'économies garanties
            </span>
          </motion.div>
        </section>

        {/* Bénéfices */}
        <section className="grid md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="bg-white border border-purple-100 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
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
        <section className="mb-16">
          <div className="text-center mb-12">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            className="bg-white border border-purple-100 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="cta-section"
          >
            <h2 className="font-manrope text-3xl font-bold text-gray-900 mb-4">
              Prêt à commencer votre aventure Club O ?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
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

            <div className="mt-8 text-center">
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