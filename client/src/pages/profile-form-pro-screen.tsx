import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BuildingOfficeIcon, 
  UserIcon, 
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  DocumentIcon,
  MapPinIcon,
  LightBulbIcon,
  PhoneIcon,
  CloudArrowUpIcon
} from '@heroicons/react/24/outline';


interface ProFormData {
  // Informations entreprise
  raisonSociale: string;
  rccm: string;
  ifu: string;
  secteurActivite: string;
  
  // Responsable principal
  prenomResponsable: string;
  nomResponsable: string;
  fonctionResponsable: string;
  emailResponsable: string;
  
  // Localisation
  adresseComplete: string;
  ville: string;
  contactPrincipal: string;
  
  // Activité commerciale
  nombreEmployes: string;
  chiffreAffaires: string;
  budgetMensuel: number;
  
  // Préférences et services
  servicesSouhaites: string[];
  
  // Documents
  logoEntreprise: File | null;
  documentRccm: File | null;
}

const ProfileFormProScreen: React.FC = () => {
  const [, setLocation] = useLocation();
  
  const [formData, setFormData] = useState<ProFormData>({
    raisonSociale: 'KONAN DIGITAL SARL',
    rccm: 'CI-ABJ-01-2024-B12-12345',
    ifu: '1234567890',
    secteurActivite: 'Services informatiques',
    prenomResponsable: 'Pierre',
    nomResponsable: 'KONAN',
    fonctionResponsable: 'Directeur Général',
    emailResponsable: 'pierre.konan@konandigi.ci',
    adresseComplete: 'Cocody Angré 8ème Tranche',
    ville: 'Abidjan',
    contactPrincipal: '+225 07 89 45 23 67',
    nombreEmployes: '6-20 employés',
    chiffreAffaires: '50M - 200M FCFA',
    budgetMensuel: 500000,
    servicesSouhaites: ['Services informatiques', 'Construction / Matériaux', 'Automobile'],
    logoEntreprise: null,
    documentRccm: null
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSecteurDropdown, setShowSecteurDropdown] = useState(false);
  const [secteurSearch, setSecteurSearch] = useState('');
  const [isRccmValid, setIsRccmValid] = useState(false);

  const secteurs = [
    'Commerce de détail',
    'Restauration',
    'Services informatiques',
    'Construction',
    'Transport et logistique',
    'Santé',
    'Éducation',
    'Industrie manufacturière',
    'Agriculture',
    'Immobilier',
    'Finance et assurance',
    'Télécommunications'
  ];

  const servicesFamilies = [
    'Restauration',
    'Hébergement',
    'Supermarché & Marché',
    'Bien-être & Beauté',
    'By Night',
    'Construction / Matériaux',
    'Automobile',
    'Électroménager',
    'Vêtements / Mode',
    'Événementiel'
  ];

  const nombreEmployesOptions = [
    '1-5 employés',
    '6-20 employés',
    '21-50 employés',
    '51-100 employés',
    '100+ employés'
  ];

  const chiffreAffairesOptions = [
    'Moins de 10M FCFA',
    '10M - 50M FCFA',
    '50M - 200M FCFA',
    '200M - 1Md FCFA',
    'Plus de 1Md FCFA'
  ];

  const villesOptions = [
    'Abidjan',
    'Bouaké',
    'Daloa',
    'San-Pédro',
    'Yamoussoukro',
    'Korhogo',
    'Man'
  ];

  // Validation RCCM
  const validateRccm = (rccm: string) => {
    const rccmPattern = /^CI-[A-Z]{3}-\d{2}-\d{4}-[A-Z]\d{2}-\d{5}$/;
    const isValid = rccmPattern.test(rccm);
    setIsRccmValid(isValid);
    return isValid;
  };

  const handleInputChange = (field: keyof ProFormData, value: string | number | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Validation en temps réel pour RCCM
    if (field === 'rccm' && typeof value === 'string') {
      validateRccm(value);
    }

    // Effacer l'erreur si l'utilisateur commence à corriger
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSecteurSelect = (secteur: string) => {
    handleInputChange('secteurActivite', secteur);
    setShowSecteurDropdown(false);
    setSecteurSearch('');
  };

  const handleServiceToggle = (service: string) => {
    const newServices = formData.servicesSouhaites.includes(service)
      ? formData.servicesSouhaites.filter(s => s !== service)
      : [...formData.servicesSouhaites, service];
    
    handleInputChange('servicesSouhaites', newServices);
  };

  const handleFileUpload = (field: 'logoEntreprise' | 'documentRccm', file: File) => {
    setFormData(prev => ({
      ...prev,
      [field]: file
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Champs obligatoires
    if (!formData.raisonSociale.trim()) newErrors.raisonSociale = 'Raison sociale requise';
    if (!formData.rccm.trim()) newErrors.rccm = 'RCCM requis';
    else if (!isRccmValid) newErrors.rccm = 'Format RCCM invalide';
    if (!formData.secteurActivite) newErrors.secteurActivite = 'Secteur d\'activité requis';
    if (!formData.prenomResponsable.trim()) newErrors.prenomResponsable = 'Prénom requis';
    if (!formData.nomResponsable.trim()) newErrors.nomResponsable = 'Nom requis';
    if (!formData.fonctionResponsable.trim()) newErrors.fonctionResponsable = 'Fonction requise';
    if (!formData.emailResponsable.trim()) newErrors.emailResponsable = 'Email requis';
    if (!formData.adresseComplete.trim()) newErrors.adresseComplete = 'Adresse requise';
    if (!formData.ville.trim()) newErrors.ville = 'Ville requise';
    if (!formData.contactPrincipal.trim()) newErrors.contactPrincipal = 'Contact requis';
    if (!formData.nombreEmployes) newErrors.nombreEmployes = 'Nombre d\'employés requis';

    // Validation email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.emailResponsable && !emailPattern.test(formData.emailResponsable)) {
      newErrors.emailResponsable = 'Email invalide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Formulaire Pro soumis:', formData);
      // TODO: Envoyer les données au backend
      setLocation('/dashboard');
    }
  };

  const filteredSecteurs = secteurs.filter(secteur =>
    secteur.toLowerCase().includes(secteurSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(circle at center, #EC681F, #B8460F)' }}>
      {/* Header avec Badge PRO */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setLocation('/profile/type')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              data-testid="button-back"
            >
              <ArrowLeftIcon className="w-6 h-6 text-white" />
            </button>
            
            <img 
              src="/attached_assets/13_1755542723122.png" 
              alt="Club O" 
              className="h-6 w-auto object-contain"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            
            <div 
              className="px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg animate-pulse"
              style={{ backgroundColor: '#EC681F' }}
            >
              PRO
            </div>
          </div>
        </div>
        


      </div>

      <div className="max-w-2xl mx-auto p-6 space-y-8">
        {/* En-tête */}
        <motion.div 
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm">
            <BuildingOfficeIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-bold text-2xl text-white">Configuration de votre profil Pro</h1>
          <p className="text-white/80 max-w-md mx-auto">
            Complétez vos informations d'entreprise pour bénéficier de tous les avantages Club O Business
          </p>
        </motion.div>

        {/* Section Entreprise */}
        <motion.div 
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3E2' }}
            >
              <BuildingOfficeIcon className="w-5 h-5" style={{ color: '#EC681F' }} />
            </div>
            <h2 className="font-semibold text-xl text-gray-900">Informations entreprise</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Raison sociale */}
            <div className="relative">
              <input 
                type="text"
                value={formData.raisonSociale}
                onChange={(e) => handleInputChange('raisonSociale', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.raisonSociale 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Raison sociale *"
                data-testid="input-raison-sociale"
              />
              {errors.raisonSociale && (
                <p className="text-red-500 text-sm mt-1">{errors.raisonSociale}</p>
              )}
            </div>
            
            {/* RCCM */}
            <div className="relative">
              <input 
                type="text"
                value={formData.rccm}
                onChange={(e) => handleInputChange('rccm', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.rccm 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="RCCM *"
                data-testid="input-rccm"
              />
              <div className="mt-1 text-xs text-gray-500">Format: CI-ABJ-01-2023-B12-12345</div>
              {isRccmValid && (
                <div className="mt-1">
                  <span className="text-orange-500 text-sm flex items-center">
                    <CheckIcon className="w-4 h-4 mr-1" />
                    RCCM valide
                  </span>
                </div>
              )}
              {errors.rccm && (
                <p className="text-red-500 text-sm mt-1">{errors.rccm}</p>
              )}
            </div>
            
            {/* IFU */}
            <div className="relative">
              <input 
                type="text"
                value={formData.ifu}
                onChange={(e) => handleInputChange('ifu', e.target.value)}
                className="w-full h-12 px-4 border border-gray-300 rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50"
                placeholder="IFU"
                data-testid="input-ifu"
              />
            </div>
            
            {/* Secteur d'activité */}
            <div className="relative">
              <input 
                type="text"
                value={formData.secteurActivite}
                onClick={() => setShowSecteurDropdown(!showSecteurDropdown)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 cursor-pointer ${
                  errors.secteurActivite 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Secteur d'activité *"
                readOnly
                data-testid="input-secteur"
              />
              <button 
                type="button"
                onClick={() => setShowSecteurDropdown(!showSecteurDropdown)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                data-testid="button-secteur-dropdown"
              >
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </button>
              
              {/* Dropdown des secteurs */}
              {showSecteurDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-xl shadow-lg z-10 max-h-48 overflow-y-auto">
                  <div className="p-2">
                    <div className="relative">
                      <input 
                        type="text"
                        value={secteurSearch}
                        onChange={(e) => setSecteurSearch(e.target.value)}
                        className="w-full px-3 py-2 pl-8 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500"
                        placeholder="Rechercher un secteur..."
                        data-testid="input-secteur-search"
                      />
                      <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-2 top-2.5" />
                    </div>
                  </div>
                  <div className="space-y-1 p-2">
                    {filteredSecteurs.map((secteur) => (
                      <button
                        key={secteur}
                        onClick={() => handleSecteurSelect(secteur)}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        data-testid={`button-secteur-${secteur.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {secteur}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {errors.secteurActivite && (
                <p className="text-red-500 text-sm mt-1">{errors.secteurActivite}</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Section Responsable */}
        <motion.div 
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3E2' }}
            >
              <UserIcon className="w-5 h-5" style={{ color: '#EC681F' }} />
            </div>
            <h2 className="font-semibold text-xl text-gray-900">Responsable principal</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Prénom responsable */}
            <div className="relative">
              <input 
                type="text"
                value={formData.prenomResponsable}
                onChange={(e) => handleInputChange('prenomResponsable', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.prenomResponsable 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Prénom *"
                data-testid="input-prenom-responsable"
              />
              {errors.prenomResponsable && (
                <p className="text-red-500 text-sm mt-1">{errors.prenomResponsable}</p>
              )}
            </div>
            
            {/* Nom responsable */}
            <div className="relative">
              <input 
                type="text"
                value={formData.nomResponsable}
                onChange={(e) => handleInputChange('nomResponsable', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.nomResponsable 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Nom *"
                data-testid="input-nom-responsable"
              />
              {errors.nomResponsable && (
                <p className="text-red-500 text-sm mt-1">{errors.nomResponsable}</p>
              )}
            </div>
            
            {/* Fonction */}
            <div className="relative">
              <input 
                type="text"
                value={formData.fonctionResponsable}
                onChange={(e) => handleInputChange('fonctionResponsable', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.fonctionResponsable 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Fonction *"
                data-testid="input-fonction-responsable"
              />
              {errors.fonctionResponsable && (
                <p className="text-red-500 text-sm mt-1">{errors.fonctionResponsable}</p>
              )}
            </div>
            
            {/* Email */}
            <div className="relative">
              <input 
                type="email"
                value={formData.emailResponsable}
                onChange={(e) => handleInputChange('emailResponsable', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.emailResponsable 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Email *"
                data-testid="input-email-responsable"
              />
              {errors.emailResponsable && (
                <p className="text-red-500 text-sm mt-1">{errors.emailResponsable}</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Section Localisation */}
        <motion.div 
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3E2' }}
            >
              <MapPinIcon className="w-5 h-5" style={{ color: '#EC681F' }} />
            </div>
            <h2 className="font-semibold text-xl text-gray-900">Localisation</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Adresse du siège social */}
            <div className="relative">
              <input 
                type="text"
                value={formData.adresseComplete}
                onChange={(e) => handleInputChange('adresseComplete', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.adresseComplete 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Adresse du siège social *"
                data-testid="input-adresse"
              />
              {errors.adresseComplete && (
                <p className="text-red-500 text-sm mt-1">{errors.adresseComplete}</p>
              )}
            </div>
            
            {/* Ville */}
            <div className="relative">
              <select
                value={formData.ville}
                onChange={(e) => handleInputChange('ville', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.ville 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                data-testid="select-ville"
              >
                <option value="">Ville *</option>
                {villesOptions.map((ville) => (
                  <option key={ville} value={ville}>{ville}</option>
                ))}
              </select>
              {errors.ville && (
                <p className="text-red-500 text-sm mt-1">{errors.ville}</p>
              )}
            </div>
            
            {/* Contact principal */}
            <div className="relative md:col-span-2">
              <input 
                type="tel"
                value={formData.contactPrincipal}
                onChange={(e) => handleInputChange('contactPrincipal', e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                  errors.contactPrincipal 
                    ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                    : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                }`}
                placeholder="Contact principal *"
                data-testid="input-contact"
              />
              {errors.contactPrincipal && (
                <p className="text-red-500 text-sm mt-1">{errors.contactPrincipal}</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Section Besoins de l'entreprise */}
        <motion.div 
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3E2' }}
            >
              <LightBulbIcon className="w-5 h-5" style={{ color: '#EC681F' }} />
            </div>
            <h2 className="font-semibold text-xl text-gray-900">Besoins de l'entreprise</h2>
          </div>
          
          <div className="space-y-6">
            {/* Familles de services prioritaires */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Familles de services prioritaires</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {servicesFamilies.map((service) => (
                  <label 
                    key={service}
                    className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.servicesSouhaites.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                      className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                      data-testid={`checkbox-${service.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <span className="text-sm">{service}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Taille de l'équipe */}
              <div className="relative">
                <select
                  value={formData.nombreEmployes}
                  onChange={(e) => handleInputChange('nombreEmployes', e.target.value)}
                  className={`w-full h-12 px-4 border rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-4 ${
                    errors.nombreEmployes 
                      ? 'border-red-500 bg-red-50 focus:ring-red-100' 
                      : 'border-gray-300 focus:border-orange-500 focus:ring-orange-100 focus:bg-orange-50'
                  }`}
                  data-testid="select-employes"
                >
                  <option value="">Taille de l'équipe *</option>
                  {nombreEmployesOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                {errors.nombreEmployes && (
                  <p className="text-red-500 text-sm mt-1">{errors.nombreEmployes}</p>
                )}
              </div>
              
              {/* Budget mensuel estimé */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Budget mensuel estimé</label>
                <div className="relative">
                  <input
                    type="range"
                    min="25000"
                    max="500000"
                    step="25000"
                    value={formData.budgetMensuel}
                    onChange={(e) => handleInputChange('budgetMensuel', parseInt(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                    style={{ 
                      background: `linear-gradient(to right, #EC681F 0%, #EC681F ${((formData.budgetMensuel - 25000) / (500000 - 25000)) * 100}%, #E5E7EB ${((formData.budgetMensuel - 25000) / (500000 - 25000)) * 100}%, #E5E7EB 100%)`
                    }}
                    data-testid="slider-budget"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>25K</span>
                    <span>500K+</span>
                  </div>
                  <div className="mt-2 text-center">
                    <span className="font-semibold text-orange-500">
                      {formData.budgetMensuel.toLocaleString()} FCFA/mois
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section Documents */}
        <motion.div 
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3E2' }}
            >
              <DocumentIcon className="w-5 h-5" style={{ color: '#EC681F' }} />
            </div>
            <h2 className="font-semibold text-xl text-gray-900">Documents (optionnel)</h2>
          </div>
          
          <div 
            className="rounded-xl p-8 text-center border-2 border-dashed transition-all duration-300 hover:border-purple-500 hover:bg-purple-50/50"
            style={{ 
              borderColor: '#EC681F',
              background: 'linear-gradient(135deg, #FEF3E2 0%, #FFFFFF 100%)'
            }}
          >
            <CloudArrowUpIcon className="w-12 h-12 mx-auto mb-4" style={{ color: '#EC681F' }} />
            <p className="text-gray-600 mb-2">Glissez vos documents ici ou cliquez pour sélectionner</p>
            <p className="text-sm text-gray-500">RCCM, Statuts, IFU (PDF, max 5MB chacun)</p>
            <input 
              type="file" 
              multiple 
              accept=".pdf" 
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload('documentRccm', e.target.files[0]);
                }
              }}
              data-testid="input-documents"
            />
            <button 
              type="button" 
              className="mt-4 px-6 py-2 rounded-xl text-white font-medium transition-colors hover:scale-105"
              style={{ backgroundColor: '#EC681F' }}
              onClick={() => document.querySelector<HTMLInputElement>('[data-testid="input-documents"]')?.click()}
              data-testid="button-upload"
            >
              Sélectionner des fichiers
            </button>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          className="flex flex-row space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button 
            type="button" 
            onClick={() => setLocation('/profile/type')}
            className="flex-1 h-12 px-6 border-2 border-white/50 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
            data-testid="button-previous"
          >
            Précédent
          </button>
          <button 
            onClick={handleSubmit}
            className="flex-1 h-12 px-6 text-white font-medium rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
            style={{ backgroundColor: '#EC681F' }}
            data-testid="button-continue"
          >
            Continuer
          </button>
        </motion.div>


      </div>
    </div>
  );
};

export default ProfileFormProScreen;