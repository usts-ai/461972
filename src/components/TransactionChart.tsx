import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';

// Données mockées pour le graphique
const data = [
  { name: '1 Août', Transactions: 4000, Volume: 2400 },
  { name: '2 Août', Transactions: 3000, Volume: 1398 },
  { name: '3 Août', Transactions: 2000, Volume: 9800 },
  { name: '4 Août', Transactions: 2780, Volume: 3908 },
  { name: '5 Août', Transactions: 1890, Volume: 4800 },
  { name: '6 Août', Transactions: 2390, Volume: 3800 },
  { name: '7 Août', Transactions: 3490, Volume: 4300 },
];

const timeRanges = ['7J', '1M', '3M', '6M', '1A'];

const TransactionChart: React.FC = () => {
  const [activeRange, setActiveRange] = useState('7J');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Activité des Transactions</h2>
        <div className="flex space-x-2">
          {timeRanges.map((range) => (
            <motion.button
              key={range}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveRange(range)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                activeRange === range
                  ? 'bg-[#007BFF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#40E0D0" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#40E0D0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#888888" fontSize={12} />
            <YAxis stroke="#888888" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                padding: '10px',
              }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '5px' }}
            />
            <Area
              type="monotone"
              dataKey="Transactions"
              stroke="#007BFF"
              fillOpacity={1}
              fill="url(#colorTransactions)"
              strokeWidth={2}
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="Volume"
              stroke="#40E0D0"
              fillOpacity={1}
              fill="url(#colorVolume)"
              strokeWidth={2}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center items-center space-x-8 mt-4">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#007BFF] mr-2"></div>
          <span className="text-sm text-gray-600">Nombre de transactions</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#40E0D0] mr-2"></div>
          <span className="text-sm text-gray-600">Volume (SOL)</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionChart;
