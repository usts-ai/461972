import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Importation des composants
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import TransactionChart from '../components/TransactionChart';
import RecentTransactions from '../components/RecentTransactions';
import AssetDistribution from '../components/AssetDistribution';
import QuickConvert from '../components/QuickConvert';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Données mockées pour les statistiques
  const stats = [
    {
      title: 'Solde Total',
      value: '24,586 SOL',
      icon: '💰',
      trend: { value: 3.5, isPositive: true },
      color: 'border-l-blue-500'
    },
    {
      title: 'Transactions du jour',
      value: '1,254',
      icon: '🔄',
      trend: { value: 12.3, isPositive: true },
      color: 'border-l-green-500'
    },
    {
      title: 'Nouveaux utilisateurs',
      value: '48',
      icon: '👥',
      trend: { value: 8.1, isPositive: true },
      color: 'border-l-purple-500'
    },
    {
      title: 'Taux de conversion',
      value: '3.2%',
      icon: '📈',
      trend: { value: 1.5, isPositive: false },
      color: 'border-l-amber-500'
    }
  ];

  // Animation de chargement
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360] 
            }}
            transition={{ 
              duration: 2,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              repeat: Infinity
            }}
            className="w-16 h-16 rounded-full bg-[#007BFF] mx-auto mb-4 flex items-center justify-center"
          >
            <span className="text-white font-bold text-xl">OZ</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl font-bold text-gray-700"
          >
            Chargement de OZAPAY...
          </motion.h2>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50 min-h-screen relative">
      {/* Overlay pour mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-10 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:block`}>
        <Sidebar isMobile={true} setMobileMenuOpen={setMobileMenuOpen} />
      </div>

      {/* Contenu principal */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <Header isMobileMenuOpen={isMobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

        {/* Contenu du dashboard */}
        <motion.main
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-6 mt-20"
        >
          {/* Titre du dashboard */}
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-800">Tableau de bord</h1>
            <p className="text-gray-500 mt-1">Bienvenue sur la plateforme OZAPAY, consultez vos statistiques</p>
          </motion.div>

          {/* Cartes statistiques */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, index) => (
              <StatCard
                key={`stat-${index}`}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                trend={stat.trend}
                color={stat.color}
              />
            ))}
          </motion.div>

          {/* Graphiques et transactions récentes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <TransactionChart />
            </motion.div>
            <motion.div variants={itemVariants}>
              <AssetDistribution />
            </motion.div>
          </div>

          {/* Tableau de transactions récentes et conversion */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <RecentTransactions />
            </motion.div>
            <motion.div variants={itemVariants}>
              <QuickConvert />
            </motion.div>
          </div>
          
          {/* Bannière KYC */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-6 rounded-xl shadow-md mb-8 text-white"
          >
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h2 className="text-xl font-bold mb-2">Complétez votre vérification KYC</h2>
                <p className="text-white text-opacity-90">
                  Déverrouillez toutes les fonctionnalités et augmentez vos limites de transactions en vérifiant votre identité.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#007BFF] font-medium py-2 px-6 rounded-lg shadow-lg hover:bg-opacity-90 transition-all duration-300"
              >
                Vérifier maintenant
              </motion.button>
            </div>
          </motion.div>
        </motion.main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
