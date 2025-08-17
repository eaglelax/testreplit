import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PhoneIcon, CheckIcon } from "@heroicons/react/24/outline";
import clubOLogo from "@assets/LOGO O 2025_Plan de travail 1 copie copy 12_1755433377845.png";

const SignUpScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState("+225 ");
  const [isPhoneValid, setIsPhoneValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Validation en temps réel du téléphone
    const value = phoneNumber.replace("+225 ", "");
    setIsPhoneValid(value.length >= 8);
  }, [phoneNumber]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // S'assurer que le préfixe +225 reste
    if (!value.startsWith("+225 ")) {
      value = "+225 " + value.replace("+225", "").trim();
    }
    setPhoneNumber(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhoneValid) return;
    
    setIsSubmitting(true);
    // Simulation d'appel API
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
  };

  const handleSSOLogin = (provider: string) => {
    console.log(`Login avec ${provider}`);
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-inter" data-testid="sign-up-screen">
      {/* Particules décoratives */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-club-o-orange rounded-full opacity-30"
            style={{
              top: `${20 + i * 20}%`,
              left: `${10 + i * 20}%`,
            }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div className="container mx-auto px-4 py-6 sm:px-6 sm:py-8 max-w-md mt-[87px] mb-[87px]">
        {/* Header avec logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            className="inline-flex items-center justify-center mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <img 
              src={clubOLogo} 
              alt="Club O Logo" 
              className="w-20 h-20 sm:w-24 sm:h-24"
            />
          </motion.div>
          <h1 className="font-manrope font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 mb-2">
            Rejoignez Club O
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-sm mx-auto">
            Créez votre compte et découvrez des économies exceptionnelles
          </p>
        </motion.div>

        {/* Formulaire principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 mb-6"
          style={{ boxShadow: "0 4px 16px rgba(73, 40, 132, 0.08)" }}
        >
          {/* Options SSO */}
          <div className="space-y-3 mb-6">
            <motion.button
              onClick={() => handleSSOLogin("Google")}
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-xl bg-white transition-all duration-150"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-google-login"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-gray-700 font-medium">Continuer avec Google</span>
            </motion.button>

            <motion.button
              onClick={() => handleSSOLogin("Apple")}
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-xl bg-black text-white transition-all duration-150"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-apple-login"
            >
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="font-medium">Continuer avec Apple</span>
            </motion.button>

            <motion.button
              onClick={() => handleSSOLogin("Facebook")}
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-xl text-white transition-all duration-150"
              style={{ backgroundColor: "#1877F2" }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-facebook-login"
            >
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="font-medium">Continuer avec Facebook</span>
            </motion.button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative bg-white px-4">
              <span className="text-sm text-gray-500">ou</span>
            </div>
          </div>

          {/* Formulaire téléphone */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Numéro de téléphone
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <PhoneIcon className="h-5 w-5 text-club-o-purple" />
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className={`block w-full pl-12 pr-12 py-3 border rounded-xl text-base focus:outline-none transition-colors ${
                    isPhoneValid 
                      ? "border-club-o-purple focus:ring-4 focus:ring-purple-100" 
                      : "border-gray-200 focus:border-club-o-purple focus:ring-4 focus:ring-purple-100"
                  }`}
                  placeholder="+225 XX XX XX XX XX"
                  data-testid="input-phone-number"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                  <CheckIcon 
                    className={`h-5 w-5 text-club-o-purple transition-opacity duration-200 ${
                      isPhoneValid ? "opacity-100" : "opacity-0"
                    }`} 
                  />
                </div>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={!isPhoneValid || isSubmitting}
              className="w-full bg-club-o-purple text-white py-3 px-6 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
              whileHover={{ scale: isPhoneValid ? 1.02 : 1 }}
              whileTap={{ scale: isPhoneValid ? 0.98 : 1 }}
              data-testid="button-continue"
            >
              {isSubmitting ? "Envoi en cours..." : "Continuer"}
            </motion.button>
          </form>

          {/* CGU */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 leading-relaxed">
              En continuant, vous acceptez nos{" "}
              <a href="#" className="text-club-o-purple hover:underline">
                Conditions Générales
              </a>{" "}
              et notre{" "}
              <a href="#" className="text-club-o-purple hover:underline">
                Politique de Confidentialité
              </a>
            </p>
          </div>
        </motion.div>

        {/* Lien connexion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-sm text-gray-600">
            Déjà membre ?{" "}
            <a href="#" className="text-club-o-purple font-semibold hover:underline">
              Se connecter
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUpScreen;