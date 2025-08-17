import { motion } from "framer-motion";
import { 
  UserIcon,
  CogIcon,
  ChartBarIcon,
  PlusIcon,
  BellIcon,
  StarIcon,
  UsersIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  ShoppingBagIcon,
  MapPinIcon,
  PhoneIcon
} from "@heroicons/react/24/outline";
import { useLocation } from "wouter";
import clubOLogoUrl from "@assets/LOGO O 2025_Plan de travail 1 copie copy 13_1755470124609.png";

const UserProfileScreen = () => {
  const [, setLocation] = useLocation();

  const handleEditProfile = () => {
    console.log("Edit profile");
  };

  const handleCreateSubAccount = () => {
    console.log("Create sub account");
  };

  const handleViewSettings = () => {
    console.log("View settings");
  };

  const handleViewNotifications = () => {
    console.log("View notifications");
  };

  const handleSubAccountAction = (action: string, accountName: string) => {
    console.log(`${action} for ${accountName}`);
  };

  const subAccounts = [
    {
      id: "marie",
      name: "Marie Dupont",
      type: "Adulte",
      status: "active",
      avatar: "MD",
      savings: "25 000 F",
      lastActive: "Il y a 2h",
      borderColor: "border-green-500",
      statusColor: "bg-green-100 text-green-700",
      avatarBg: "bg-blue-100",
      avatarColor: "text-blue-600"
    },
    {
      id: "lucas",
      name: "Lucas Dupont",
      type: "Enfant (12 ans)",
      status: "active",
      avatar: "LD",
      limit: "50 000 F",
      used: "15 000 F",
      borderColor: "border-green-500",
      statusColor: "bg-green-100 text-green-700",
      avatarBg: "bg-yellow-100",
      avatarColor: "text-yellow-600"
    },
    {
      id: "team",
      name: "Équipe Marketing",
      type: "Professionnel",
      status: "suspended",
      avatar: "EM",
      members: "5 collaborateurs",
      suspended: "2 jours",
      borderColor: "border-gray-400",
      statusColor: "bg-gray-100 text-gray-600",
      avatarBg: "bg-gray-100",
      avatarColor: "text-gray-600"
    }
  ];

  const stats = [
    {
      icon: CurrencyDollarIcon,
      title: "Économies totales",
      value: "127 500 F",
      description: "Ce mois",
      iconBg: "bg-orange-50",
      iconColor: "text-club-o-orange"
    },
    {
      icon: ChartBarIcon,
      title: "Transactions",
      value: "142",
      description: "Ce mois",
      iconBg: "bg-purple-50",
      iconColor: "text-club-o-purple"
    },
    {
      icon: UsersIcon,
      title: "Sous-comptes",
      value: "4",
      description: "Actifs",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600"
    }
  ];

  const recentActivity = [
    {
      title: "Achat Supermarché SOCOCÉ",
      amount: "-15 500 F",
      savings: "+2 500 F",
      time: "Il y a 2h",
      account: "Marie Dupont"
    },
    {
      title: "Restaurant Chez Kader",
      amount: "-8 000 F",
      savings: "+1 200 F",
      time: "Hier",
      account: "Jean Dupont"
    },
    {
      title: "Pharmacie Nouvelle",
      amount: "-12 000 F",
      savings: "+1 800 F",
      time: "Avant-hier",
      account: "Lucas Dupont"
    }
  ];

  return (
    <div 
      className="min-h-screen"
      style={{
        background: `radial-gradient(circle at center, #492884, #1C1636)`
      }}
    >
      {/* Header */}
      <motion.header 
        className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-40"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Avatar avec badge plan */}
              <motion.div 
                className="relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
              >
                <div className="w-20 h-20 bg-club-o-purple rounded-full flex items-center justify-center text-white font-bold text-2xl border-4 border-club-o-orange">
                  JD
                </div>
                {/* Badge Plan */}
                <motion.div 
                  className="absolute -bottom-1 -right-1 bg-club-o-orange text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <StarIcon className="w-3 h-3 mr-1" />
                  PRO
                </motion.div>
              </motion.div>
              
              {/* Informations utilisateur */}
              <motion.div 
                className="space-y-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h1 className="text-2xl font-manrope font-bold text-gray-900">Jean Dupont</h1>
                <p className="text-sm text-gray-600 flex items-center">
                  <PhoneIcon className="w-4 h-4 mr-1" />
                  jean.dupont@email.com
                </p>
                <p className="text-sm text-gray-600 flex items-center">
                  <PhoneIcon className="w-4 h-4 mr-1" />
                  +225 07 12 34 56 78
                </p>
              </motion.div>
            </div>
            
            {/* Plan et économies */}
            <motion.div 
              className="text-right space-y-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.div 
                className="bg-club-o-purple text-white px-4 py-2 rounded-lg shadow-lg"
                animate={{ boxShadow: ['0 0 20px rgba(73, 40, 132, 0.3)', '0 0 30px rgba(73, 40, 132, 0.6)', '0 0 20px rgba(73, 40, 132, 0.3)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-sm font-semibold">Plan Professionnel</div>
                <div className="text-xs opacity-90">Expire le 15/03/2024</div>
              </motion.div>
              <motion.div 
                className="bg-green-50 text-green-700 px-4 py-2 rounded-lg"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <div className="text-lg font-bold">127 500 F</div>
                <div className="text-xs">Total économisé</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        
        {/* Section Sous-comptes */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-manrope font-semibold text-white">Sous-comptes</h2>
            <span className="text-sm text-gray-300">4 comptes actifs</span>
          </div>
          
          {/* Cards sous-comptes swipables */}
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {subAccounts.map((account, index) => (
              <motion.div
                key={account.id}
                className={`flex-none w-72 bg-white rounded-xl border-2 ${account.borderColor} p-6 shadow-lg hover:scale-105 transition-all duration-300 ${account.status === 'suspended' ? 'opacity-70' : ''}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                data-testid={`sub-account-${account.id}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${account.avatarBg} rounded-full flex items-center justify-center`}>
                      <UserIcon className={`w-6 h-6 ${account.avatarColor}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.type}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 ${account.statusColor} text-xs rounded-full font-medium`}>
                    {account.status === 'active' ? 'Actif' : 'Suspendu'}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  {account.status === 'active' && account.id !== 'lucas' && (
                    <>
                      <div className="text-sm text-gray-600">
                        Économies ce mois: <span className="font-semibold text-club-o-orange">{account.savings}</span>
                      </div>
                      <div className="text-sm text-gray-600">Dernière utilisation: {account.lastActive}</div>
                    </>
                  )}
                  {account.id === 'lucas' && (
                    <>
                      <div className="text-sm text-gray-600">
                        Limite mensuelle: <span className="font-semibold">{account.limit}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Utilisé: <span className="font-semibold text-club-o-orange">{account.used}</span>
                      </div>
                    </>
                  )}
                  {account.status === 'suspended' && (
                    <>
                      <div className="text-sm text-gray-600">
                        Membres: <span className="font-semibold">{account.members}</span>
                      </div>
                      <div className="text-sm text-gray-600">Suspendu depuis: {account.suspended}</div>
                    </>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {account.status === 'active' ? (
                    <>
                      <button 
                        onClick={() => handleSubAccountAction('modify', account.name)}
                        className="flex-1 bg-club-o-purple text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors"
                        data-testid={`modify-${account.id}`}
                      >
                        {account.id === 'lucas' ? 'Gérer' : 'Modifier'}
                      </button>
                      <button 
                        onClick={() => handleSubAccountAction('suspend', account.name)}
                        className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        data-testid={`suspend-${account.id}`}
                      >
                        {account.id === 'lucas' ? 'Limites' : 'Suspendre'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => handleSubAccountAction('reactivate', account.name)}
                        className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                        data-testid={`reactivate-${account.id}`}
                      >
                        Réactiver
                      </button>
                      <button 
                        onClick={() => handleSubAccountAction('delete', account.name)}
                        className="flex-1 border border-red-300 text-red-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                        data-testid={`delete-${account.id}`}
                      >
                        Supprimer
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section Statistiques */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-xl font-manrope font-semibold text-white mb-6">Statistiques du compte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                data-testid={`stat-card-${index}`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${stat.iconBg} rounded-full flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.title}</div>
                    <div className="text-xs text-gray-500">{stat.description}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section Activité récente */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <h2 className="text-xl font-manrope font-semibold text-white mb-6">Activité récente</h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                data-testid={`activity-${index}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <ShoppingBagIcon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                      <p className="text-sm text-gray-600">{activity.account} • {activity.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{activity.amount}</div>
                    <div className="text-sm text-green-600 font-medium">{activity.savings}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* FAB - Floating Action Button */}
      <motion.button
        onClick={handleCreateSubAccount}
        className="fixed bottom-6 right-6 w-14 h-14 bg-club-o-orange text-white rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1.6, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        data-testid="fab-create-account"
      >
        <PlusIcon className="w-6 h-6 mx-auto" />
      </motion.button>
    </div>
  );
};

export default UserProfileScreen;