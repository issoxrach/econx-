import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles, Shield, Newspaper, UserCheck } from 'lucide-react';
import { NavSection } from '../types';
import { EconexLogo } from './EconexLogo';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenJoinModal: () => void;
  isAdmin: boolean;
  onOpenAdminLogin: () => void;
  onOpenAdminPanel: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenJoinModal,
  isAdmin,
  onOpenAdminLogin,
  onOpenAdminPanel,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'leaders', label: 'Our Leaders' },
    { id: 'activities', label: 'Activities' },
    { id: 'news', label: 'News & Bulletin' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5'
          : 'bg-white py-3.5 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with official Econex Club emblem and original navy text */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-hidden cursor-pointer"
          >
            <EconexLogo size={38} showText={false} />
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#0C2340] block leading-none">
                ECONEX <span className="text-[#0C2340]">CLUB</span>
              </span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mt-0.5">
                UHBC Chlef
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#133A66] bg-[#133A66]/10 font-extrabold'
                      : 'text-gray-600 hover:text-[#133A66] hover:bg-gray-100/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Admin Portal + Join */}
          <div className="hidden md:flex items-center gap-2.5">
            {isAdmin ? (
              <button
                onClick={onOpenAdminPanel}
                className="inline-flex items-center gap-1.5 bg-[#133A66] hover:bg-[#0e2a4a] text-white px-3.5 py-2 rounded-xl font-bold text-xs shadow-xs transition-all cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#FF4A11]" />
                <span>Admin Panel</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-[#133A66] px-3.5 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer border border-gray-200"
              >
                <Shield className="w-3.5 h-3.5 text-[#FF4A11]" />
                <span>Admin</span>
              </button>
            )}

            <button
              onClick={onOpenJoinModal}
              className="inline-flex items-center gap-2 bg-[#FF4A11] hover:bg-[#e03e09] text-white px-4 py-2 rounded-xl font-bold text-xs shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Join Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-gray-700 hover:text-[#133A66] hover:bg-gray-100 transition-colors focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-gray-100 bg-white rounded-2xl px-2 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-1 text-left">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'text-[#133A66] bg-[#133A66]/10 font-extrabold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-2 mt-1 border-t border-gray-100 flex flex-col gap-2">
                {isAdmin ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdminPanel();
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-[#133A66] text-white py-2.5 px-4 rounded-xl font-bold text-xs shadow-xs"
                  >
                    <Shield className="w-4 h-4 text-[#FF4A11]" />
                    <span>Open Admin Control Panel</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdminLogin();
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#133A66] py-2.5 px-4 rounded-xl font-bold text-xs border border-gray-200"
                  >
                    <Shield className="w-4 h-4 text-[#FF4A11]" />
                    <span>Admin Login</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenJoinModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF4A11] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md active:bg-[#e03e09]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Join Econex Club</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
