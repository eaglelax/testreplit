import React from 'react';
import { motion } from 'framer-motion';

interface StepProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepLabel?: string;
  className?: string;
  stepColor?: string;
  completedColor?: string;
  textColor?: string;
}

/**
 * Composant de barre de progression par étapes standardisé
 * Basé sur le style de la PAGE 18 (ProfileFormParticularScreen)
 */
const StepProgressBar: React.FC<StepProgressBarProps> = ({
  currentStep,
  totalSteps,
  stepLabel = "Étape",
  className = "",
  stepColor = "bg-white/30",
  completedColor = "bg-white",
  textColor = "text-white/80"
}) => {
  return (
    <motion.div 
      className={`mb-4 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.6 }}
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex space-x-2 flex-1">
          {Array.from({ length: totalSteps }).map((_, index) => {
            const stepNumber = index + 1;
            return (
              <div 
                key={stepNumber}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  stepNumber <= currentStep ? completedColor : stepColor
                }`}
              />
            );
          })}
        </div>
      </div>
      <p className={`text-sm ${textColor} text-center`}>
        {stepLabel} {currentStep} sur {totalSteps}
      </p>
    </motion.div>
  );
};

export default StepProgressBar;