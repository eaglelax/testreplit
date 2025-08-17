import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserIcon, 
  EnvelopeIcon, 
  MapPinIcon, 
  CreditCardIcon,
  CheckIcon 
} from '@heroicons/react/24/outline';

interface FormData {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  preferences: string[];
}

const ProfileFormParticularScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  
  // Récupérer l'étape depuis l'URL
  const getStepFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    const stepParam = params.get('step');
    return stepParam ? parseInt(stepParam, 10) : 1;
  };
  
  const [currentStep, setCurrentStep] = useState(getStepFromURL());
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    birthDate: '',
    gender: '',
    email: '',
    phone: '+225 XX XX XX XX',
    address: '',
    city: '',
    preferences: []
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'Prénom requis';
        if (!formData.lastName.trim()) newErrors.lastName = 'Nom requis';
        if (!formData.birthDate) newErrors.birthDate = 'Date de naissance requise';
        if (!formData.gender) newErrors.gender = 'Genre requis';
        break;
      case 2:
        // Email optionnel, pas de validation stricte
        break;
      case 3:
        if (!formData.address.trim()) newErrors.address = 'Adresse requise';
        if (!formData.city.trim()) newErrors.city = 'Ville requise';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        const newStep = currentStep + 1;
        setCurrentStep(newStep);
        // Mettre à jour l'URL pour refléter l'étape
        window.history.pushState({}, '', `/profile/setup-particulier?step=${newStep}`);
      } else {
        handleSubmit();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      // Mettre à jour l'URL pour refléter l'étape
      window.history.pushState({}, '', `/profile/setup-particulier?step=${newStep}`);
    }
  };

  // Écouter les changements d'URL pour synchroniser l'étape
  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentStep(getStepFromURL());
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleGenderSelect = (gender: string) => {
    setFormData(prev => ({ ...prev, gender }));
    if (errors.gender) {
      setErrors(prev => ({ ...prev, gender: '' }));
    }
  };

  const handlePreferenceToggle = (preference: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(preference)
        ? prev.preferences.filter(p => p !== preference)
        : [...prev.preferences, preference]
    }));
  };

  const handleSubmit = () => {
    console.log('Formulaire soumis:', formData);
    setLocation('/onboarding/completion');
  };

  const progressSteps = [
    { number: 1, title: 'Identité', icon: UserIcon },
    { number: 2, title: 'Contact', icon: EnvelopeIcon },
    { number: 3, title: 'Adresse', icon: MapPinIcon },
    { number: 4, title: 'Préférences', icon: CreditCardIcon }
  ];

  const preferences = [
    'Restauration', 'Hébergement', 'Supermarché', 'By Night',
    'Construction', 'Automobile', 'Électroménager', 'Mode',
    'Bien-être', 'Événementiel'
  ];

  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(circle at center, #492884, #1C1636)' }}>
      {/* Header avec logo et progress */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-6">
          {/* Logo Club O */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ background: 'linear-gradient(135deg, #492884, #5D3A9A)' }}>
                O
              </div>
              <motion.div 
                className="w-3 h-3 rounded-full absolute -bottom-1 -right-1"
                style={{ backgroundColor: '#EC681F' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
          
          {/* Progress bar */}
          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex space-x-2 flex-1">
                {[1, 2, 3, 4].map((step) => (
                  <div 
                    key={step}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      step <= currentStep ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-white/80 text-center">
              Étape {currentStep} sur 4
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Formulaire principal */}
      <div className="max-w-md mx-auto px-4 py-8">
        <motion.div 
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {/* Section 1: Identité */}
            {currentStep === 1 && (
              <motion.div
                key="identity"
                className="mb-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <div className="mr-3" style={{ color: '#492884' }}>
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <h2 className="font-semibold text-xl text-gray-900">Identité</h2>
                </div>
                
                <div className="space-y-6">
                  {/* Prénom */}
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                        errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-purple-600'
                      }`}
                      placeholder="Prénom"
                      data-testid="input-firstName"
                    />
                    {formData.firstName && !errors.firstName && (
                      <CheckIcon className="w-5 h-5 text-purple-600 absolute right-4 top-3.5" />
                    )}
                    {errors.firstName && (
                      <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  
                  {/* Nom */}
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                        errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-purple-600'
                      }`}
                      placeholder="Nom"
                      data-testid="input-lastName"
                    />
                    {formData.lastName && !errors.lastName && (
                      <CheckIcon className="w-5 h-5 text-purple-600 absolute right-4 top-3.5" />
                    )}
                    {errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                    )}
                  </div>
                  
                  {/* Date de naissance */}
                  <div className="relative">
                    <input 
                      type="date" 
                      value={formData.birthDate}
                      onChange={(e) => handleInputChange('birthDate', e.target.value)}
                      className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                        errors.birthDate ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-purple-600'
                      }`}
                      data-testid="input-birthDate"
                    />
                    {errors.birthDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.birthDate}</p>
                    )}
                  </div>
                  
                  {/* Genre */}
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-3">Genre</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Homme', 'Femme'].map((gender) => (
                        <motion.button 
                          key={gender}
                          type="button"
                          onClick={() => handleGenderSelect(gender.toLowerCase())}
                          className={`h-12 border-2 rounded-xl text-center transition-all duration-200 ${
                            formData.gender === gender.toLowerCase()
                              ? 'border-purple-600 bg-purple-50 text-purple-600'
                              : 'border-gray-200 hover:border-purple-600'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-testid={`button-gender-${gender.toLowerCase()}`}
                        >
                          {gender}
                        </motion.button>
                      ))}
                    </div>
                    {errors.gender && (
                      <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Section 2: Contact */}
            {currentStep === 2 && (
              <motion.div
                key="contact"
                className="mb-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <div className="mr-3" style={{ color: '#492884' }}>
                    <EnvelopeIcon className="w-6 h-6" />
                  </div>
                  <h2 className="font-semibold text-xl text-gray-900">Contact</h2>
                </div>
                
                <div className="space-y-6">
                  {/* Email */}
                  <div className="relative">
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full h-12 px-4 border border-gray-200 rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-600"
                      placeholder="Email (optionnel)"
                      data-testid="input-email"
                    />
                  </div>
                  
                  {/* Téléphone */}
                  <div className="relative">
                    <input 
                      type="tel" 
                      value={formData.phone}
                      className="w-full h-12 px-4 border border-gray-200 rounded-xl text-base bg-gray-50"
                      readOnly
                      data-testid="input-phone"
                    />
                    <div className="absolute right-4 top-3.5">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Section 3: Adresse */}
            {currentStep === 3 && (
              <motion.div
                key="address"
                className="mb-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <div className="mr-3" style={{ color: '#492884' }}>
                    <MapPinIcon className="w-6 h-6" />
                  </div>
                  <h2 className="font-semibold text-xl text-gray-900">Adresse</h2>
                </div>
                
                <div className="space-y-6">
                  {/* Adresse */}
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                        errors.address ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-purple-600'
                      }`}
                      placeholder="Adresse"
                      data-testid="input-address"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                    )}
                  </div>
                  
                  {/* Ville */}
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                        errors.city ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-purple-600'
                      }`}
                      placeholder="Ville"
                      data-testid="input-city"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Section 4: Préférences */}
            {currentStep === 4 && (
              <motion.div
                key="preferences"
                className="mb-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <div className="mr-3" style={{ color: '#492884' }}>
                    <CreditCardIcon className="w-6 h-6" />
                  </div>
                  <h2 className="font-semibold text-xl text-gray-900">Préférences</h2>
                </div>
                
                <p className="text-gray-600 mb-6 text-sm">
                  Sélectionnez les services qui vous intéressent le plus (optionnel)
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  {preferences.map((preference) => (
                    <motion.button
                      key={preference}
                      type="button"
                      onClick={() => handlePreferenceToggle(preference)}
                      className={`h-12 px-4 border-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        formData.preferences.includes(preference)
                          ? 'border-purple-600 bg-purple-50 text-purple-600'
                          : 'border-gray-200 text-gray-700 hover:border-purple-600'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid={`button-preference-${preference.toLowerCase()}`}
                    >
                      {preference}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className={`flex ${currentStep === 1 ? 'justify-center' : 'justify-between'} mt-8`}>
            {currentStep > 1 && (
              <motion.button 
                onClick={prevStep}
                className="flex-1 h-12 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold mr-4 hover:bg-purple-50 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="button-previous"
              >
                Retour
              </motion.button>
            )}
            <motion.button 
              onClick={nextStep}
              className="flex-1 h-12 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#492884' }}
              whileHover={{ backgroundColor: '#EC681F' }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-next"
            >
              {currentStep === 4 ? 'Finaliser' : 'Continuer'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileFormParticularScreen;