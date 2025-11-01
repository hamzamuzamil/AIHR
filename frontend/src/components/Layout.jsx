import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';
import { 
  FiHome, FiBriefcase, FiUsers, FiTarget, FiMenu, FiX, 
  FiLogOut, FiUser, FiChevronDown 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/jobs', label: 'Jobs', icon: FiBriefcase },
    { path: '/candidates', label: 'Candidates', icon: FiUsers },
    { path: '/matches', label: 'Matches', icon: FiTarget },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-[#1A1A1A] via-gray-900 to-[#0F0F0F]' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      {/* Luxury Navigation */}
      <nav className={`sticky top-0 z-50 backdrop-blur-xl transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-black/40 border-b border-luxury-gold/20 shadow-luxury-dark'
          : 'bg-white/80 border-b border-gray-200 shadow-luxury'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link 
              to="/dashboard" 
              className="flex items-center space-x-3 group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className={`relative p-2 rounded-xl ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-luxury-gold to-amber-600 shadow-glow'
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg'
                }`}
              >
                <span className="text-2xl font-bold text-white">A</span>
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl"></div>
              </motion.div>
              <div>
                <h1 className={`text-2xl font-display font-bold bg-gradient-to-r ${
                  theme === 'dark'
                    ? 'from-luxury-gold to-amber-400 bg-clip-text text-transparent'
                    : 'from-primary-600 to-primary-800 bg-clip-text text-transparent'
                }`}>
                  AIHR
                </h1>
                <p className={`text-xs ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  AI Recruitment
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-4 py-2 rounded-xl transition-all duration-300 group ${
                      active
                        ? theme === 'dark'
                          ? 'bg-luxury-gold/20 text-luxury-gold'
                          : 'bg-primary-50 text-primary-600'
                        : theme === 'dark'
                        ? 'text-gray-300 hover:text-luxury-gold hover:bg-white/5'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className={`absolute inset-0 rounded-xl ${
                          theme === 'dark'
                            ? 'bg-luxury-gold/10 border border-luxury-gold/30'
                            : 'bg-primary-100 border border-primary-200'
                        }`}
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-white/5 hover:bg-white/10 text-gray-200'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    theme === 'dark'
                      ? 'bg-gradient-to-br from-luxury-gold to-amber-600'
                      : 'bg-gradient-to-br from-primary-500 to-primary-600'
                  }`}>
                    <FiUser className="w-4 h-4 text-white" />
                  </div>
                  <span className="hidden lg:block font-medium">{user?.name}</span>
                  <FiChevronDown className={`w-4 h-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`absolute right-0 mt-2 w-48 rounded-xl shadow-2xl overflow-hidden ${
                        theme === 'dark'
                          ? 'bg-gray-800 border border-gray-700'
                          : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className={`p-4 border-b ${
                        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                      }`}>
                        <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {user?.name}
                        </p>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                          {user?.email}
                        </p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className={`w-full flex items-center space-x-2 px-4 py-3 transition-colors ${
                          theme === 'dark'
                            ? 'hover:bg-red-900/20 text-red-400'
                            : 'hover:bg-red-50 text-red-600'
                        }`}
                      >
                        <FiLogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-2 rounded-lg ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`md:hidden overflow-hidden ${
                theme === 'dark' ? 'bg-gray-900/95' : 'bg-white/95'
              } backdrop-blur-xl border-t ${
                theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
              }`}
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                        active
                          ? theme === 'dark'
                            ? 'bg-luxury-gold/20 text-luxury-gold'
                            : 'bg-primary-50 text-primary-600'
                          : theme === 'dark'
                          ? 'text-gray-300 hover:bg-white/5'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
