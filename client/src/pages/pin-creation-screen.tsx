// PAGE 20 - PinCreationScreen (/auth/create-pin)
import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LockClosedIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  FingerPrintIcon
} from '@heroicons/react/24/outline';
import StepProgressBar from '../components/StepProgressBar';

const PinCreationScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  const [pin, setPin] = useState(['', '', '', '']);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '']);
  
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
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);
  const confirmPinRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Écouter les changements d'URL pour mettre à jour l'étape
  useEffect(() => {
    const handleUrlChange = () => {
      const newStep = getStepFromURL();
      console.log('🔄 PAGE 20 - Changement URL détecté, nouvelle étape:', newStep);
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
    }

    // Focus sur le champ suivant si une valeur est entrée
    if (value && index < 3 && refs.current[index + 1]) {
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
        }
      }
    }
  };

  const validatePin = (pinArray: string[]): boolean => {
    const pinString = pinArray.join('');
    
    // Vérifications de sécurité
    if (pinString.length !== 4) return false;
    if (pinString === '1234' || pinString === '0000' || pinString === '9999') return false;
    if (/^(\d)\1{3}$/.test(pinString)) return false; // Tous les chiffres identiques
    
    return true;
  };

  const handleContinue = () => {
    setError('');

    if (step === 'create') {
      if (!validatePin(pin)) {
        setError('PIN non sécurisé. Évitez 1234, 0000 ou des chiffres identiques.');
        // Animation de secousse
        pinRefs.current.forEach(ref => {
          if (ref) {
            ref.classList.add('animate-bounce');
            setTimeout(() => ref.classList.remove('animate-bounce'), 500);
          }
        });
        return;
      }
      
      setStep('confirm');
      setConfirmPin(['', '', '', '']);
      // Synchroniser l'URL avec l'étape
      window.history.pushState(null, '', '/auth/create-pin?step=2');
    } else if (step === 'confirm') {
      if (pin.join('') !== confirmPin.join('')) {
        setError('Les codes PIN ne correspondent pas. Veuillez réessayer.');
        setConfirmPin(['', '', '', '']);
        if (confirmPinRefs.current[0]) {
          confirmPinRefs.current[0].focus();
        }
        return;
      }
      
      // Simuler la sauvegarde du PIN
      setTimeout(() => {
        setStep('success');
        // Synchroniser l'URL avec l'étape
        window.history.pushState(null, '', '/auth/create-pin?step=3');
        setTimeout(() => {
          setLocation('/auth/login'); // Redirection vers la page de connexion
        }, 2000);
      }, 500);
    }
  };

  const handleBack = () => {
    if (step === 'confirm') {
      setStep('create');
      setError('');
      setConfirmPin(['', '', '', '']);
      // Synchroniser l'URL avec l'étape
      window.history.pushState(null, '', '/auth/create-pin?step=1');
    } else {
      setLocation('/profile/setup-pro'); // Retour à la page précédente
    }
  };

  const toggleBiometric = () => {
    setBiometricEnabled(!biometricEnabled);
  };

  const renderPinInputs = (isConfirm = false) => {
    const currentPin = isConfirm ? confirmPin : pin;
    const refs = isConfirm ? confirmPinRefs : pinRefs;
    
    return (
      <div className="flex justify-center space-x-4 mb-6">
        {[0, 1, 2, 3].map((index) => (
          <input
            key={index}
            ref={el => refs.current[index] = el}
            type="tel"
            maxLength={1}
            value={currentPin[index]}
            onChange={(e) => handlePinChange(index, e.target.value, isConfirm)}
            onKeyDown={(e) => handleKeyDown(index, e, isConfirm)}
            className={`w-14 h-14 border-2 rounded-xl bg-gray-50 text-center text-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4 ${
              error 
                ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                : currentPin[index] 
                  ? 'border-purple-500 bg-purple-500 text-white focus:ring-purple-100' 
                  : 'border-gray-300 focus:border-purple-500 focus:bg-purple-50 focus:ring-purple-100'
            }`}
            data-testid={`pin-input-${isConfirm ? 'confirm-' : ''}${index}`}
            autoComplete="off"
          />
        ))}
      </div>
    );
  };

  if (step === 'success') {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4"
        style={{ 
          background: 'radial-gradient(circle at center, #492884, #1C1636)'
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
              <h1 className="font-bold text-2xl text-gray-900 mb-2">PIN créé avec succès !</h1>
              <p className="text-gray-600 mb-6">Votre compte est maintenant sécurisé</p>
              
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span>Redirection en cours...</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ 
        background: 'radial-gradient(circle at center, #492884, #1C1636)'
      }}
    >
      <motion.div 
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          {/* Progress Bar */}
          <div className="mb-6 px-4">
            <StepProgressBar 
              currentStep={step === 'create' ? 1 : step === 'confirm' ? 2 : 3} 
              totalSteps={3}
              stepLabel="Étape"
              completedColor="bg-purple-600"
              stepColor="bg-purple-200"
              textColor="text-purple-600"
            />
          </div>
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 rounded-full border-2 border-purple-600 flex items-center justify-center">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              </div>
            </div>
            <h1 className="font-bold text-2xl text-gray-900 mb-2">Créez votre code PIN</h1>
            <p className="text-gray-600 text-sm">Sécurisez votre compte avec un code à 4 chiffres</p>
          </div>

          {/* PIN Creation Form */}
          <motion.div className="space-y-6">
            {/* Lock Icon & Instructions */}
            <div className="text-center mb-6">
              <motion.div 
                className="w-16 h-16 mx-auto mb-4 bg-purple-50 rounded-full flex items-center justify-center relative"
                animate={{ rotate: step === 'confirm' ? 180 : 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 rounded-full border-2 border-purple-300 animate-pulse"></div>
                <LockClosedIcon className="w-8 h-8 text-purple-600" />
              </motion.div>
              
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
                  <p className="text-gray-600 text-sm">
                    {step === 'create' 
                      ? 'Choisissez 4 chiffres faciles à retenir' 
                      : 'Saisissez à nouveau votre code PIN'
                    }
                  </p>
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

            {/* Security Tips - Only shown during creation */}
            {step === 'create' && (
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h4 className="font-semibold text-sm text-gray-900 flex items-center">
                  <ShieldCheckIcon className="w-4 h-4 mr-2 text-purple-600" />
                  Conseils sécurité
                </h4>
                
                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                  <div className="flex items-start mb-2">
                    <XCircleIcon className="w-4 h-4 mt-0.5 mr-2 text-red-500 flex-shrink-0" />
                    <div className="text-xs text-gray-700">
                      <strong>Évitez :</strong> 1234, 0000, votre année de naissance
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="w-4 h-4 mt-0.5 mr-2 text-green-500 flex-shrink-0" />
                    <div className="text-xs text-gray-700">
                      <strong>Recommandé :</strong> Combinaison personnelle non évidente
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Biometric Toggle - Only shown during creation */}
            {step === 'create' && (
              <motion.div 
                className="bg-gray-50 rounded-xl p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FingerPrintIcon className="w-5 h-5 mr-3 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Authentification biométrique</p>
                      <p className="text-xs text-gray-600">Empreinte digitale ou Face ID</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleBiometric}
                    className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-purple-100 ${
                      biometricEnabled ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                    data-testid="biometric-toggle"
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                        biometricEnabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleContinue}
                disabled={
                  step === 'create' 
                    ? pin.some(digit => digit === '') 
                    : confirmPin.some(digit => digit === '')
                }
                className="w-full h-12 bg-purple-600 hover:bg-orange-500 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                data-testid="button-continue"
              >
                {step === 'create' ? 'Continuer' : 'Créer le PIN'}
              </button>
              
              <button
                onClick={handleBack}
                className="w-full h-12 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105"
                data-testid="button-back"
              >
                Retour
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PinCreationScreen;