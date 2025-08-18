// PAGE 21 - PinCreationProScreen (/auth/create-pin-pro)
import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  FingerPrintIcon,
  InformationCircleIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';
import StepProgressBar from '../components/StepProgressBar';

const PinCreationProScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '', '', '']);
  
  // Gestion des étapes via URL params
  const getStepFromURL = (): 'create' | 'confirm' | 'success' => {
    const params = new URLSearchParams(window.location.search);
    const stepParam = params.get('step');
    
    switch (stepParam) {
      case '1': return 'create';
      case '2': return 'confirm';
      case '3': return 'success';
      default: return 'create';
    }
  };
  
  const [step, setStep] = useState<'create' | 'confirm' | 'success'>(getStepFromURL());
  const [error, setError] = useState('');
  const [securityLevel, setSecurityLevel] = useState('Faible');
  const [securityProgress, setSecurityProgress] = useState(20);
  const [biometricEnabled] = useState(true); // Obligatoire pour les comptes Pro
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);
  const confirmPinRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Écouter les changements d'URL pour mettre à jour l'étape
  useEffect(() => {
    const handleUrlChange = () => {
      const newStep = getStepFromURL();
      console.log('🔄 PAGE 21 - Changement URL détecté, nouvelle étape:', newStep);
      if (newStep !== step) {
        setStep(newStep);
      }
    };

    window.addEventListener('popstate', handleUrlChange);
    
    // Vérifier aussi les changements de URL via History API
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;
    
    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      setTimeout(handleUrlChange, 0);
    };
    
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(window.history, args);
      setTimeout(handleUrlChange, 0);
    };
    
    handleUrlChange(); // Vérifier au montage
    
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, [step]);

  // Focus sur le premier input au montage
  useEffect(() => {
    if (step === 'create' && pinRefs.current[0]) {
      pinRefs.current[0].focus();
    } else if (step === 'confirm' && confirmPinRefs.current[0]) {
      confirmPinRefs.current[0].focus();
    }
  }, [step]);

  const calculateSecurityLevel = (pinArray: string[]): { level: string; progress: number } => {
    const pinString = pinArray.join('');
    if (pinString.length < 6) return { level: 'Faible', progress: 20 };

    let score = 0;

    // Longueur (6 caractères requis)
    if (pinString.length === 6) score += 20;

    // Pas de séquences (123456, 654321)
    const hasSequence = /012345|123456|234567|345678|456789|987654|876543|765432|654321|543210/.test(pinString);
    if (!hasSequence) score += 20;

    // Pas de répétitions (111111, 222222, etc.)
    const hasRepeats = /^(\d)\1{5}$/.test(pinString);
    if (!hasRepeats) score += 20;

    // Pas de motifs simples (121212, 123123, etc.)
    const hasSimplePattern = /^(\d{1,3})\1+$/.test(pinString);
    if (!hasSimplePattern) score += 20;

    // Diversité des chiffres
    const uniqueDigits = new Set(pinString.split('')).size;
    if (uniqueDigits >= 4) score += 20;

    if (score <= 40) return { level: 'Faible', progress: 20 };
    if (score <= 60) return { level: 'Moyen', progress: 50 };
    if (score <= 80) return { level: 'Bon', progress: 75 };
    return { level: 'Excellent', progress: 100 };
  };

  const handlePinChange = (index: number, value: string, isConfirm = false) => {
    if (value.length > 1) return; // Empêcher plus d'un caractère
    if (!/^\d*$/.test(value)) return; // Seuls les chiffres

    const currentPin = isConfirm ? [...confirmPin] : [...pin];
    const refs = isConfirm ? confirmPinRefs : pinRefs;
    
    currentPin[index] = value;
    
    if (isConfirm) {
      setConfirmPin(currentPin);
    } else {
      setPin(currentPin);
      // Calculer le niveau de sécurité uniquement pour la création
      const security = calculateSecurityLevel(currentPin);
      setSecurityLevel(security.level);
      setSecurityProgress(security.progress);
    }

    // Focus sur le champ suivant si une valeur est entrée
    if (value && index < 5 && refs.current[index + 1]) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent, isConfirm = false) => {
    const refs = isConfirm ? confirmPinRefs : pinRefs;
    
    // Gestion du backspace
    if (e.key === 'Backspace') {
      const currentPin = isConfirm ? [...confirmPin] : [...pin];
      
      if (currentPin[index] === '' && index > 0) {
        // Si le champ est vide, aller au précédent
        refs.current[index - 1]?.focus();
      } else {
        // Vider le champ actuel
        currentPin[index] = '';
        if (isConfirm) {
          setConfirmPin(currentPin);
        } else {
          setPin(currentPin);
          const security = calculateSecurityLevel(currentPin);
          setSecurityLevel(security.level);
          setSecurityProgress(security.progress);
        }
      }
    }
  };

  const validatePin = (pinArray: string[]): boolean => {
    const pinString = pinArray.join('');
    
    // Vérifications de sécurité renforcées pour Pro
    if (pinString.length !== 6) return false;
    
    // Interdire les PIN faibles
    const weakPatterns = [
      /^(\d)\1{5}$/, // Tous identiques (111111)
      /012345|123456|234567|345678|456789/, // Séquences croissantes
      /987654|876543|765432|654321|543210/, // Séquences décroissantes
      /^(\d{1,3})\1+$/, // Motifs répétés (123123)
    ];

    return !weakPatterns.some(pattern => pattern.test(pinString));
  };

  const handleContinue = () => {
    setError('');

    if (step === 'create') {
      if (!validatePin(pin)) {
        setError('PIN non conforme aux exigences de sécurité professionnelle. Évitez les séquences et répétitions.');
        // Animation de secousse
        pinRefs.current.forEach(ref => {
          if (ref) {
            ref.classList.add('animate-bounce');
            setTimeout(() => ref.classList.remove('animate-bounce'), 500);
          }
        });
        return;
      }
      
      if (securityProgress < 75) {
        setError('Niveau de sécurité insuffisant pour un compte professionnel. Utilisez des chiffres plus variés.');
        return;
      }
      
      setStep('confirm');
      setConfirmPin(['', '', '', '', '', '']);
      // Synchroniser l'URL avec l'étape
      window.history.pushState(null, '', '/auth/create-pin-pro?step=2');
    } else if (step === 'confirm') {
      if (pin.join('') !== confirmPin.join('')) {
        setError('Les codes PIN ne correspondent pas. Veuillez réessayer.');
        setConfirmPin(['', '', '', '', '', '']);
        if (confirmPinRefs.current[0]) {
          confirmPinRefs.current[0].focus();
        }
        return;
      }
      
      // Simuler la sauvegarde du PIN Pro
      setTimeout(() => {
        setStep('success');
        // Synchroniser l'URL avec l'étape
        window.history.pushState(null, '', '/auth/create-pin-pro?step=3');
        setTimeout(() => {
          setLocation('/profile/setup-success'); // Redirection vers confirmation
        }, 2000);
      }, 500);
    }
  };

  const handleBack = () => {
    if (step === 'confirm') {
      setStep('create');
      setError('');
      setConfirmPin(['', '', '', '', '', '']);
      // Synchroniser l'URL avec l'étape
      window.history.pushState(null, '', '/auth/create-pin-pro?step=1');
    } else {
      setLocation('/profile/setup-pro'); // Retour à la page précédente
    }
  };

  const renderPinInputs = (isConfirm = false) => {
    const currentPin = isConfirm ? confirmPin : pin;
    const refs = isConfirm ? confirmPinRefs : pinRefs;
    
    return (
      <div className="flex justify-center space-x-3 mb-6">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <input
            key={index}
            ref={el => refs.current[index] = el}
            type="password"
            maxLength={1}
            value={currentPin[index]}
            onChange={(e) => handlePinChange(index, e.target.value, isConfirm)}
            onKeyDown={(e) => handleKeyDown(index, e, isConfirm)}
            className={`w-12 h-12 border-2 rounded-xl bg-gray-50 text-center text-xl font-bold transition-all duration-200 focus:outline-none focus:ring-4 ${
              error 
                ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                : currentPin[index] 
                  ? 'border-orange-500 bg-orange-500 text-white focus:ring-orange-100' 
                  : 'border-gray-300 focus:border-orange-500 focus:bg-orange-50 focus:ring-orange-100'
            }`}
            data-testid={`pin-input-pro-${isConfirm ? 'confirm-' : ''}${index}`}
            autoComplete="off"
          />
        ))}
      </div>
    );
  };

  const getSecurityColor = () => {
    if (securityProgress <= 40) return 'text-red-500';
    if (securityProgress <= 60) return 'text-yellow-500';
    if (securityProgress <= 80) return 'text-blue-500';
    return 'text-green-500';
  };

  if (step === 'success') {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4"
        style={{ 
          background: 'radial-gradient(circle at center, #EC681F, #D65A1C)'
        }}
      >
        <motion.div 
          className="w-full max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
            <motion.div 
              className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <CheckCircleIcon className="w-10 h-10 text-green-600" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="font-bold text-2xl text-gray-900 mb-2">PIN Pro créé avec succès !</h1>
              <p className="text-gray-600 mb-6">Votre compte professionnel est maintenant sécurisé</p>
              
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span>Finalisation du profil...</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4 lg:p-8"
      style={{ 
        background: 'radial-gradient(circle at center, #EC681F, #D65A1C)'
      }}
    >
      {/* Badge Pro */}
      <motion.div 
        className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 tracking-wider shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ 
          boxShadow: '0 0 20px rgba(236, 104, 31, 0.3)'
        }}
      >
        PRO
      </motion.div>

      <motion.div 
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          {/* Progress Bar */}
          <div className="mb-6 px-4">
            <StepProgressBar 
              currentStep={step === 'create' ? 1 : 2} 
              totalSteps={2}
              stepLabel="Étape"
              completedColor="bg-orange-600"
              stepColor="bg-orange-200"
              textColor="text-orange-600"
            />
          </div>
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto bg-orange-50 rounded-full flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-8 h-8 text-orange-600" />
            </div>
            <h1 className="font-bold text-2xl text-gray-900 mb-2">Créez votre PIN sécurisé</h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Pour votre sécurité professionnelle, créez un PIN à 6 chiffres complexe
            </p>
          </div>

          {/* PIN Creation Form */}
          <motion.div className="space-y-6">
            {/* Instructions */}
            <div className="text-center mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {step === 'create' ? 'Créez votre PIN' : 'Confirmez votre PIN'}
                  </h3>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* PIN Inputs */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: step === 'confirm' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: step === 'confirm' ? -20 : 20 }}
                transition={{ duration: 0.3 }}
              >
                {renderPinInputs(step === 'confirm')}
              </motion.div>
            </AnimatePresence>

            {/* Niveau de sécurité - Seulement pendant la création */}
            {step === 'create' && (
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Niveau de sécurité</span>
                  <span className={`font-medium ${getSecurityColor()}`}>
                    {securityLevel}
                  </span>
                </div>
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${securityProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center"
                >
                  <XCircleIcon className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                  <span className="text-red-700 text-sm">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Conseils de sécurité - Seulement pendant la création */}
            {step === 'create' && (
              <motion.div 
                className="bg-orange-50 border border-orange-200 rounded-xl p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-start space-x-3">
                  <InformationCircleIcon className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <div className="font-medium text-gray-900 mb-1">Conseils de sécurité :</div>
                    <ul className="text-gray-600 space-y-1 text-xs">
                      <li>• Évitez les suites (123456) et répétitions (111111)</li>
                      <li>• N'utilisez pas votre date de naissance</li>
                      <li>• Choisissez une combinaison personnelle unique</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Authentification biométrique - Obligatoire pour Pro */}
            <motion.div 
              className="bg-gray-50 rounded-xl p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FingerPrintIcon className="w-6 h-6 mr-3 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Authentification biométrique</p>
                    <p className="text-xs text-gray-600">Obligatoire pour les comptes Pro</p>
                  </div>
                </div>
                <div className="relative w-12 h-6 rounded-full bg-orange-600">
                  <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200" />
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleContinue}
                disabled={
                  step === 'create' 
                    ? pin.some(digit => digit === '') 
                    : confirmPin.some(digit => digit === '')
                }
                className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                data-testid="button-continue-pro"
              >
                {step === 'create' ? 'Continuer' : 'Créer le PIN Pro'}
              </button>
              
              <button
                onClick={handleBack}
                className="w-full h-12 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105"
                data-testid="button-back-pro"
              >
                Retour
              </button>
            </div>
          </motion.div>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-6 text-sm text-white/70 max-w-md">
          <div className="flex items-center justify-center space-x-2">
            <LockClosedIcon className="w-4 h-4" />
            <span>Ce PIN protège vos transactions et données sensibles</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PinCreationProScreen;