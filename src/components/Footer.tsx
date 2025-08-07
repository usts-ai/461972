import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    { title: 'Société', links: ['À propos', 'Carrières', 'Presse', 'Blog'] },
    { title: 'Produits', links: ['Portefeuille', 'Échange', 'API', 'Solutions pro'] },
    { title: 'Support', links: ['Centre d\'aide', 'Statut', 'Contact', 'FAQ'] },
    { title: 'Légal', links: ['CGU', 'Confidentialité', 'Sécurité', 'Cookies'] }
  ];

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white border-t border-gray-200 pt-10 pb-6 mt-10 md:ml-64"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {footerLinks.map((column, columnIdx) => (
            <div key={`column-${columnIdx}`}>
              <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase mb-3">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIdx) => (
                  <li key={`link-${columnIdx}-${linkIdx}`}>
                    <motion.a 
                      href="#" 
                      whileHover={{ x: 3 }}
                      className="text-sm text-gray-500 hover:text-[#007BFF] transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-8 border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xs">OZ</span>
              </div>
              <span className="text-gray-600 font-semibold">OZAPAY</span>
            </div>
            
            <div className="flex space-x-4 mb-4 md:mb-0">
              {['Twitter', 'LinkedIn', 'GitHub', 'Discord'].map((social, idx) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="text-gray-400 hover:text-[#007BFF] text-sm transition-colors duration-300"
                >
                  {social}
                </motion.a>
              ))}
            </div>
            
            <p className="text-sm text-gray-400">
              © {currentYear} OZAPAY. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
