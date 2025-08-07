import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Interfaces
interface SidebarProps {
  isMobile: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, setMobileMenuOpen }) => {
  const [activeItem, setActiveItem] = useState<string>("dashboard");

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Tableau de bord", icon: "📊" },
    { id: "transactions", label: "Transactions", icon: "💸" },
    { id: "wallet", label: "Portefeuille", icon: "👛" },
    { id: "users", label: "Utilisateurs", icon: "👥" },
    { id: "settings", label: "Paramètres", icon: "⚙️" }
  ];

  const handleNavClick = (id: string) => {
    setActiveItem(id);
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.aside 
      initial={{ x: isMobile ? -280 : 0 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="bg-[#007BFF] text-white h-screen w-64 fixed left-0 top-0 shadow-lg z-20"
    >
      <div className="p-5">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center mb-8 mt-2"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-3">
            <span className="text-[#007BFF] font-bold text-xl">OZ</span>
          </div>
          <h1 className="text-2xl font-bold">OZAPAY</h1>
        </motion.div>

        <nav>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <motion.li
                key={item.id}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition-all duration-300 ${
                    activeItem === item.id
                      ? "bg-white bg-opacity-20 font-medium"
                      : "hover:bg-white hover:bg-opacity-10"
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                  {activeItem === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-1.5 h-5 bg-white rounded-full"
                    />
                  )}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="absolute bottom-5 left-0 right-0 px-5">
        <div className="p-4 rounded-xl bg-[#40E0D0] bg-opacity-20">
          <h3 className="font-medium text-sm">Solde actuel</h3>
          <p className="text-2xl font-bold mt-1">24,586 SOL</p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
