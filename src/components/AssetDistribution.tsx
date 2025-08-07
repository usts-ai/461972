import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

// Données mockées pour la distribution des actifs
const data = [
  { name: 'SOL', value: 65, color: '#007BFF' },
  { name: 'BTC', value: 15, color: '#FF8C00' },
  { name: 'ETH', value: 10, color: '#7B1FA2' },
  { name: 'USDC', value: 8, color: '#40E0D0' },
  { name: 'Autres', value: 2, color: '#999999' },
];

const RADIAN = Math.PI / 180;

// Composant personnalisé pour les étiquettes
const renderCustomizedLabel = (props: any) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize="12"
      fontWeight="bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// Composant personnalisé pour l'info-bulle
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-md border border-gray-100">
        <p className="font-semibold">{payload[0].name}</p>
        <p className="text-sm text-gray-600">{`${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

const AssetDistribution: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white p-6 rounded-xl shadow-md h-full"
    >
      <h2 className="text-xl font-bold mb-6">Distribution des Actifs</h2>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              formatter={(value, entry: any) => (
                <span className="text-sm font-medium text-gray-700">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-6">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-2">Crypto</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-2">Allocation</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider pb-2">Valeur</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <motion.tr
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="border-t border-gray-100"
              >
                <td className="py-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="font-medium">{item.name}</span>
                  </div>
                </td>
                <td className="py-2">
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                      className="h-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></motion.div>
                  </div>
                </td>
                <td className="py-2 text-right font-medium">
                  {(item.value * 245.86).toFixed(2)} SOL
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default AssetDistribution;
