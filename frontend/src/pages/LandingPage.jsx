import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';
import ThreeScene from '../components/ThreeScene';
import { motion } from 'framer-motion';
import { 
  FiArrowRight, FiBriefcase, FiUsers, FiTarget, FiTrendingUp,
  FiCheck, FiMenu, FiX, FiChevronDown
} from 'react-icons/fi';

const LandingPage = () => {
  const { theme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresExpanded, setFeaturesExpanded] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className={`min-h-screen overflow-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-[#1A1A1A] via-gray-900 to-[#0F0F0F]' 
        : 'bg-gradient-to-br from-gray-50 via-blue-50/30 to-white'
    }`}>
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-black/40 border-b border-luxury-gold/20 shadow-luxury-dark'
          : 'bg-white/80 border-b border-gray-200 shadow-luxury'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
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
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('features')}
                className={`font-medium transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-300 hover:text-luxury-gold' 
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className={`font-medium transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-300 hover:text-luxury-gold' 
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`font-medium transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-300 hover:text-luxury-gold' 
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Testimonials
              </button>
              <ThemeToggle />
              <Link
                to="/login"
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  theme === 'dark'
                    ? 'text-gray-200 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`px-6 py-2 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white shadow-glow'
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg'
                }`}
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg ${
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
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t ${
              theme === 'dark' ? 'border-gray-800 bg-gray-900/95' : 'border-gray-200 bg-white/95'
            } backdrop-blur-xl`}
          >
            <div className="px-4 py-4 space-y-2">
              <button
                onClick={() => scrollToSection('features')}
                className={`block w-full text-left px-4 py-3 rounded-xl font-medium ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className={`block w-full text-left px-4 py-3 rounded-xl font-medium ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`block w-full text-left px-4 py-3 rounded-xl font-medium ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Testimonials
              </button>
              <Link
                to="/login"
                className={`block w-full text-center px-4 py-3 rounded-xl font-medium ${
                  theme === 'dark'
                    ? 'text-gray-200 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`block w-full text-center px-4 py-3 rounded-xl font-semibold ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white'
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                }`}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section with 3D Background */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* 3D Scene Background */}
        <div className="absolute inset-0 z-0 opacity-40">
          <ThreeScene />
        </div>

        {/* Animated Gradient Overlay */}
        <div className={`absolute inset-0 z-5 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#1A1A1A]/80 via-transparent to-[#0F0F0F]/80'
            : 'bg-gradient-to-b from-gray-50/80 via-transparent to-white/80'
        }`} />

        {/* Content Overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              AI-Driven Recruitment
              <span className={`block bg-gradient-to-r ${
                theme === 'dark'
                  ? 'from-luxury-gold to-amber-400 bg-clip-text text-transparent'
                  : 'from-primary-600 to-primary-800 bg-clip-text text-transparent'
              }`}>
                Assistant
              </span>
            </h1>
            <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Automatically match thousands of candidates to job descriptions using
              advanced semantic relevance and AI-powered matching algorithms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/register"
                  className={`px-10 py-4 text-lg font-semibold rounded-xl shadow-2xl transition-all transform ${
                    theme === 'dark'
                      ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white shadow-glow hover:shadow-glow-lg'
                      : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl'
                  }`}
                >
                  Get Started Free <FiArrowRight className="inline ml-2" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className={`px-10 py-4 text-lg font-semibold rounded-xl border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-luxury-gold text-luxury-gold hover:bg-luxury-gold/10'
                      : 'border-primary-600 text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  Learn More
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Powerful Features
            </h2>
            <p className={`text-xl ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Everything you need to streamline your recruitment process
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FiTarget className="w-8 h-8" />}
              title="Smart Matching"
              description="AI-powered semantic matching between candidates and job requirements with relevance scoring."
              theme={theme}
            />
            <FeatureCard
              icon={<FiUsers className="w-8 h-8" />}
              title="Candidate Management"
              description="Efficiently manage candidate profiles, bulk import data, and track your recruitment pipeline."
              theme={theme}
            />
            <FeatureCard
              icon={<FiTrendingUp className="w-8 h-8" />}
              title="Fast & Scalable"
              description="Process thousands of candidates instantly with our optimized matching engine."
              theme={theme}
            />
            <FeatureCard
              icon={<FiBriefcase className="w-8 h-8" />}
              title="Job Management"
              description="Create, edit, and manage job postings with detailed requirements and specifications."
              theme={theme}
            />
            <FeatureCard
              icon={<FiCheck className="w-8 h-8" />}
              title="Real-time Analytics"
              description="Track matching scores, view statistics, and monitor your recruitment metrics in real-time."
              theme={theme}
            />
            <FeatureCard
              icon={<FiTarget className="w-8 h-8" />}
              title="Bulk Import"
              description="Import hundreds of candidates at once via CSV files for faster processing."
              theme={theme}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className={`py-24 ${
        theme === 'dark' ? 'bg-gray-900/50' : 'bg-gray-100/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              How It Works
            </h2>
            <p className={`text-xl ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Simple, efficient, and powerful
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Create Job Postings"
              description="Post your job requirements with detailed descriptions and skills needed."
              theme={theme}
            />
            <StepCard
              number="02"
              title="Add Candidates"
              description="Import candidates individually or in bulk via CSV files."
              theme={theme}
            />
            <StepCard
              number="03"
              title="Get Matches"
              description="Our AI automatically matches candidates to jobs with relevance scores."
              theme={theme}
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              What Recruiters Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Sarah Johnson"
              role="Head of Talent Acquisition"
              company="TechCorp"
              quote="AIHR has transformed how we match candidates. The AI-powered matching is incredibly accurate!"
              theme={theme}
            />
            <TestimonialCard
              name="Michael Chen"
              role="Recruitment Manager"
              company="StartupHub"
              quote="The bulk import feature saved us hours of manual work. Highly recommended!"
              theme={theme}
            />
            <TestimonialCard
              name="Emily Rodriguez"
              role="HR Director"
              company="Global Solutions"
              quote="Best recruitment tool we've used. The matching scores are spot-on!"
              theme={theme}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-24 ${
        theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-[#1A1A1A]' : 'bg-gradient-to-br from-primary-50 to-white'
      }`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Ready to Transform Your Recruitment?
            </h2>
            <p className={`text-xl mb-8 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Join thousands of recruiters who trust AIHR for their candidate matching needs.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/register"
                className={`inline-block px-10 py-4 text-lg font-semibold rounded-xl shadow-2xl transition-all ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white shadow-glow hover:shadow-glow-lg'
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                Start Free Trial <FiArrowRight className="inline ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${
        theme === 'dark' ? 'bg-[#0F0F0F] border-gray-800 text-gray-400' : 'bg-white border-gray-200 text-gray-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-lg font-semibold">AI-Driven Recruitment Assistant</p>
              <p className="text-sm">© 2024 AIHR. Built with React, Node.js, and Three.js</p>
            </div>
            <div className="flex space-x-6">
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Sign Up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, theme }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className={`luxury-card p-8 transition-all duration-300 ${
      theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
    }`}
  >
    <div className={`inline-flex p-4 rounded-xl mb-4 ${
      theme === 'dark'
        ? 'bg-luxury-gold/20 text-luxury-gold'
        : 'bg-primary-100 text-primary-600'
    }`}>
      {icon}
    </div>
    <h3 className={`text-2xl font-bold mb-4 ${
      theme === 'dark' ? 'text-white' : 'text-gray-900'
    }`}>
      {title}
    </h3>
    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
      {description}
    </p>
  </motion.div>
);

const StepCard = ({ number, title, description, theme }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center"
  >
    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
      theme === 'dark'
        ? 'bg-luxury-gold/20 text-luxury-gold'
        : 'bg-primary-100 text-primary-600'
    }`}>
      <span className="text-2xl font-bold">{number}</span>
    </div>
    <h3 className={`text-2xl font-bold mb-4 ${
      theme === 'dark' ? 'text-white' : 'text-gray-900'
    }`}>
      {title}
    </h3>
    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
      {description}
    </p>
  </motion.div>
);

const TestimonialCard = ({ name, role, company, quote, theme }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`luxury-card p-8 ${
      theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
    }`}
  >
    <p className={`text-lg italic mb-6 ${
      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
    }`}>
      "{quote}"
    </p>
    <div>
      <p className={`font-bold ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>
        {name}
      </p>
      <p className={`text-sm ${
        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
      }`}>
        {role} at {company}
      </p>
    </div>
  </motion.div>
);

export default LandingPage;
