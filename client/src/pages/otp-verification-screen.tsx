import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ShieldCheckIcon, InformationCircleIcon } from "@heroicons/react/24/outline";
import StepProgressBar from '../components/StepProgressBar';

const OTPVerificationScreen = () => {
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const phoneNumber = "+225 07 XX XX XX 89"; // This would come from previous screen

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    
    return () => clearInterval(interval);
  }, [timer]);

  // Calculate progress for circular timer
  const circumference = 113.097;
  const progress = ((30 - timer) / 30) * circumference;

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d$/.test(value) && value !== "") return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Backspace handling
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "");
    
    if (pastedData.length === 6) {
      const newOtp = pastedData.split("").slice(0, 6);
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) return;

    setIsVerifying(true);
    setError("");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo, consider "123456" as correct code
      if (otpCode === "123456") {
        console.log("OTP verified successfully");
        // Navigate to next screen
      } else {
        setError("Code incorrect. Veuillez réessayer.");
        // Shake animation by adding/removing error class
        inputRefs.current.forEach(input => {
          input?.classList.add("error");
          setTimeout(() => input?.classList.remove("error"), 500);
        });
        setOtp(new Array(6).fill(""));
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setError("Erreur de vérification. Réessayez.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    
    console.log("Resending OTP...");
    setTimer(30);
    setCanResend(false);
    setOtp(new Array(6).fill(""));
    setError("");
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every(digit => digit !== "");

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4" 
      style={{ 
        background: `radial-gradient(circle at center, #492884, #1C1636)` 
      }} 
      data-testid="otp-verification-screen"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        {/* Card Container */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
          {/* Progress Bar */}
          <div className="mb-6 px-4">
            <StepProgressBar 
              currentStep={1} 
              totalSteps={1}
              stepLabel="Vérification"
              completedColor="bg-club-o-orange"
              stepColor="bg-orange-200"
              textColor="text-club-o-orange"
            />
          </div>
          
          {/* Header */}
          <div className="text-center mb-8">
            {/* Icon */}
            <div className="mx-auto w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheckIcon className="w-8 h-8 text-club-o-orange" />
            </div>
            
            {/* Title */}
            <h1 className="font-manrope text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Vérification de sécurité
            </h1>
            
            {/* Subtitle */}
            <p className="font-inter text-sm sm:text-base text-gray-600 leading-relaxed">
              Saisissez le code à 6 chiffres envoyé au<br />
              <span className="font-semibold text-club-o-purple">{phoneNumber}</span>
            </p>
          </div>
          
          {/* OTP Input Container */}
          <div className="mb-8">
            <div className="flex justify-center space-x-2 sm:space-x-3 mb-6" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={el => inputRefs.current[index] = el}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(e.target.value, index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  className={`
                    w-10 h-10 sm:w-12 sm:h-12 text-center text-lg sm:text-xl font-semibold
                    border-2 rounded-xl transition-all duration-150 focus:outline-none
                    ${digit 
                      ? "border-club-o-purple bg-club-o-purple text-white" 
                      : "border-gray-200 bg-gray-50 focus:border-club-o-purple focus:bg-purple-50"
                    }
                    focus:ring-4 focus:ring-purple-100
                  `}
                  data-testid={`otp-input-${index}`}
                />
              ))}
            </div>
            
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm text-center"
                data-testid="error-message"
              >
                {error}
              </motion.div>
            )}
          </div>
          
          {/* Timer Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <svg className="w-12 h-12 transform -rotate-90">
                  <circle 
                    cx="24" 
                    cy="24" 
                    r="18" 
                    stroke="#E5E7EB" 
                    strokeWidth="4" 
                    fill="none"
                  />
                  <circle 
                    cx="24" 
                    cy="24" 
                    r="18" 
                    stroke="#EC681F" 
                    strokeWidth="4" 
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - progress}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-club-o-orange font-inter font-semibold text-sm">
                    {timer}
                  </span>
                </div>
              </div>
            </div>
            
            <p className="font-inter text-sm text-gray-500 mb-2">
              Nouveau code dans <span className="text-club-o-orange font-medium">{timer} secondes</span>
            </p>
            
            <button
              onClick={handleResend}
              disabled={!canResend}
              className="font-inter text-sm text-club-o-purple font-medium hover:text-club-o-orange transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="resend-button"
            >
              Renvoyer le code
            </button>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-4">
            <motion.button
              onClick={handleVerify}
              disabled={!isComplete || isVerifying}
              className="w-full h-12 bg-club-o-purple text-white font-inter font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 hover:bg-club-o-orange hover:scale-[1.02]"
              whileHover={{ scale: isComplete ? 1.02 : 1 }}
              whileTap={{ scale: isComplete ? 0.98 : 1 }}
              data-testid="verify-button"
            >
              <div className="flex items-center justify-center">
                <span>{isVerifying ? "Vérification..." : "Vérifier le code"}</span>
                {isVerifying && (
                  <motion.div
                    className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
            </motion.button>
            
            <button
              className="w-full h-12 border-2 border-club-o-purple text-club-o-purple font-inter font-semibold rounded-xl hover:bg-club-o-purple hover:text-white hover:scale-[1.02] transition-all duration-150"
              data-testid="modify-number-button"
            >
              Modifier le numéro
            </button>
          </div>
          
          {/* Security Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 p-4 bg-purple-50 rounded-2xl"
          >
            <div className="flex items-start space-x-3">
              <InformationCircleIcon className="w-5 h-5 text-club-o-purple mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-inter text-sm text-gray-700 leading-relaxed">
                  Ce code expire dans <span className="font-semibold text-club-o-purple">5 minutes</span>. Ne le partagez avec personne pour votre sécurité.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default OTPVerificationScreen;