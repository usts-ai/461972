import React, { useState } from 'react';
import { motion } from 'framer-motion';

const currencies = [
  { code: 'SOL', name: 'Solana' },
  { code: 'BTC', name: 'Bitcoin' },
  { code: 'ETH', name: 'Ethereum' },
  { code: 'USDC', name: 'USD Coin' }
];

const QuickConvert: React.FC = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('SOL');
  const [toCurrency, setToCurrency] = useState<string>('USDC');
  const [isConverting, setIsConverting] = useState<boolean>(false);
  
  // Taux de conversion mockés
  const conversionRates: Record<string, Record<string, number>> = {
    'SOL': { 'BTC': 0.000015, 'ETH': 0.00022, 'USDC': 22.45, 'SOL': 1 },
    'BTC': { 'SOL': 66600, 'ETH': 14.23, 'USDC': 29850, 'BTC': 1 },
    'ETH': { 'SOL': 4550, 'BTC': 0.07, 'USDC': 2050, 'ETH': 1 },
    'USDC': { 'SOL': 0.045, 'BTC': 0.000034, 'ETH': 0.00049, 'USDC': 1 }
  };

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConverting(true);
    
    // Simulation de traitement
    setTimeout(() => {
      setIsConverting(false);
    }, 1000);
  };

  const calculateConversionResult = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return '0';
    
    const rate = conversionRates[fromCurrency][toCurrency];
    return (numAmount * rate).toFixed(6);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5, 
        delay: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <motion.h2 
        variants={childVariants}
        className="text-xl font-bold mb-6"
      >
        Conversion Rapide
      </motion.h2>

      <form onSubmit={handleConvert}>
        <motion.div variants={childVariants} className="mb-4">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Montant
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            placeholder="Montant à convertir"
            min="0"
            step="any"
            required
          />
        </motion.div>

        <div className="flex items-center justify-between space-x-4 mb-4">
          <motion.div variants={childVariants} className="flex-1">
            <label htmlFor="fromCurrency" className="block text-sm font-medium text-gray-700 mb-1">
              De
            </label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF] bg-white"
            >
              {currencies.map((currency) => (
                <option key={`from-${currency.code}`} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </motion.div>

          <motion.button
            variants={childVariants}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={swapCurrencies}
            className="mt-6 p-2 rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </motion.button>

          <motion.div variants={childVariants} className="flex-1">
            <label htmlFor="toCurrency" className="block text-sm font-medium text-gray-700 mb-1">
              À
            </label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF] bg-white"
            >
              {currencies.map((currency) => (
                <option key={`to-${currency.code}`} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </motion.div>
        </div>

        <motion.div variants={childVariants} className="bg-gray-50 p-4 rounded-lg mb-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Vous recevrez</p>
              <p className="text-2xl font-bold">{calculateConversionResult()} {toCurrency}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Taux de change</p>
              <p className="text-sm font-medium">
                1 {fromCurrency} = {conversionRates[fromCurrency][toCurrency]} {toCurrency}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.button
          variants={childVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full py-3 bg-[#007BFF] hover:bg-[#0066CC] text-white font-medium rounded-lg transition-colors duration-300 flex justify-center items-center"
          disabled={isConverting}
        >
          {isConverting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Conversion en cours...
            </>
          ) : (
            'Convertir'
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default QuickConvert;
