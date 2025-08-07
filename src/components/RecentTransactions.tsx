import React from 'react';
import { motion } from 'framer-motion';

interface Transaction {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

const transactions: Transaction[] = [
  {
    id: 'tx1',
    user: {
      name: 'Marie Laurent',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    type: 'deposit',
    amount: 245.8,
    currency: 'SOL',
    status: 'completed',
    date: '07/08/2025 14:22'
  },
  {
    id: 'tx2',
    user: {
      name: 'Thomas Mercier',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    type: 'withdrawal',
    amount: 85.2,
    currency: 'SOL',
    status: 'pending',
    date: '07/08/2025 13:58'
  },
  {
    id: 'tx3',
    user: {
      name: 'Sophie Dubois',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    type: 'transfer',
    amount: 1024,
    currency: 'SOL',
    status: 'completed',
    date: '07/08/2025 12:05'
  },
  {
    id: 'tx4',
    user: {
      name: 'Lucas Moreau',
      avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    type: 'deposit',
    amount: 450,
    currency: 'SOL',
    status: 'failed',
    date: '07/08/2025 10:31'
  },
  {
    id: 'tx5',
    user: {
      name: 'Emma Petit',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    type: 'transfer',
    amount: 720.45,
    currency: 'SOL',
    status: 'completed',
    date: '07/08/2025 09:17'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'failed':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'deposit':
      return (
        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      );
    case 'withdrawal':
      return (
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      );
    case 'transfer':
      return (
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </div>
      );
    default:
      return null;
  }
};

const RecentTransactions: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Transactions Récentes</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-[#007BFF] hover:text-[#40E0D0] text-sm font-medium transition-colors duration-200"
        >
          Voir tout
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
              <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
              <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
              <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {transactions.map((transaction, index) => (
              <motion.tr 
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ backgroundColor: 'rgba(0, 123, 255, 0.05)' }}
                className="cursor-pointer"
              >
                <td className="py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-9 w-9 rounded-full overflow-hidden flex-shrink-0">
                      <img src={transaction.user.avatar} alt={transaction.user.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{transaction.user.name}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {getTypeIcon(transaction.type)}
                    <span className="ml-2 text-sm text-gray-700 capitalize">
                      {transaction.type === 'deposit' ? 'Dépôt' : 
                       transaction.type === 'withdrawal' ? 'Retrait' : 'Transfert'}
                    </span>
                  </div>
                </td>
                <td className="py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    transaction.type === 'deposit' ? 'text-green-600' : 
                    transaction.type === 'withdrawal' ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {transaction.type === 'withdrawal' ? '-' : transaction.type === 'deposit' ? '+' : ''}
                    {transaction.amount} {transaction.currency}
                  </span>
                </td>
                <td className="py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                    {transaction.status === 'completed' ? 'Complété' : 
                     transaction.status === 'pending' ? 'En attente' : 'Échoué'}
                  </span>
                </td>
                <td className="py-4 whitespace-nowrap text-sm text-gray-500">
                  {transaction.date}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentTransactions;
