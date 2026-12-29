import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navigation } from '../../data/navigation';
import Button from '../common/Button';
import AnimatedBalanexLogo from '../common/AnimatedBalanexLogo';
import AnimatedBMAcademyLogo from '../common/AnimatedBMAcademyLogo';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const handleDropdownToggle = (e, name) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const isAcademyPage = location.pathname.startsWith('/academy');

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenDropdown(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white shadow-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center group flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center"
            >
              {isAcademyPage ? (
                <AnimatedBMAcademyLogo size="normal" />
              ) : (
                <AnimatedBalanexLogo size="normal" />
              )}
            </motion.div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={(e) => handleDropdownToggle(e, item.name)}
                      className={`flex items-center font-medium text-nav transition-colors ${
                        location.pathname.startsWith('/services') ? 'text-accent' : 'text-gray-700 hover:text-accent'
                      }`}
                      aria-expanded={openDropdown === item.name}
                    >
                      {item.name}
                      <ChevronDown className="ml-1 w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-black/90 backdrop-blur-sm rounded-xl shadow-xl border border-purple-500/30 py-2 z-50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.route}
                              className={`block px-4 py-3 text-nav transition-colors ${
                                location.pathname === subItem.route
                                  ? 'text-accent bg-purple-500/20'
                                  : 'text-gray-200 hover:bg-purple-500/10 hover:text-accent'
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.route}
                    className={`font-medium text-nav transition-all duration-300 relative group ${
                      location.pathname === item.route
                        ? 'text-accent'
                        : 'text-gray-700 hover:text-accent'
                    }`}
                  >
                    {item.name}
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full ${
                      location.pathname === item.route ? 'w-full' : ''
                    }`} />
                  </Link>
                )}
              </div>
            ))}
            <Link to="/contact">
              <Button size="sm">Let's Talk</Button>
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="container-custom py-6 space-y-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={(e) => handleDropdownToggle(e, item.name)}
                        className="w-full text-left font-medium text-nav-mobile py-2"
                        className="flex items-center justify-between w-full text-left text-gray-700 font-medium py-3 hover:text-accent transition-colors"
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            openDropdown === item.name ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 space-y-2 pb-2"
                          >
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.route}
                                className={`block py-3 px-4 rounded-lg transition-colors ${
                                  location.pathname === subItem.route
                                    ? 'text-accent bg-purple-500/20'
                                    : 'text-gray-200 hover:text-accent hover:bg-purple-500/10'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.route}
                      className={`block py-3 font-medium transition-colors ${
                        location.pathname === item.route
                          ? 'text-accent'
                          : 'text-gray-700 hover:text-accent'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200">
                <Link to="/contact" className="block">
                  <Button className="w-full">Let's Talk</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
