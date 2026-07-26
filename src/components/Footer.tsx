import React from 'react';
import { Mail, MapPin, ArrowUp, Shield } from 'lucide-react';
import { NavSection } from '../types';
import { EconexLogo } from './EconexLogo';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenJoinModal: () => void;
  onOpenAdminLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenJoinModal,
  onOpenAdminLogin,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#133A66] text-white pt-16 pb-8 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 text-left">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <EconexLogo size={36} showText={false} />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block leading-none">
                  ECONEX CLUB
                </span>
                <span className="text-[10px] font-medium text-gray-300 uppercase tracking-widest block mt-0.5">
                  UHBC Chlef, Algeria
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
              Empowering students at Hassiba Ben Bouali University through leadership, economic insights, youth dialogue, and pedagogical field trips like visiting the Port of Ténès.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#FF4A11] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-300 font-medium">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('leaders')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Leaders
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('activities')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Key Initiatives
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('news')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  News & Bulletin
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="text-[#FF4A11] font-bold hover:underline transition-all cursor-pointer"
                >
                  Join Econex Club
                </button>
              </li>
            </ul>
          </div>

          {/* University Location Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-[#FF4A11] uppercase tracking-wider">
              University Campus
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF4A11] shrink-0 mt-0.5" />
                <span>Hassiba Ben Bouali University, BP 78C Hay Es-Salem, Chlef 02000, Algeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF4A11] shrink-0" />
                <span>econex.club@univ-chlef.dz</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenAdminLogin}
                className="inline-flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#FF4A11]" />
                <span>Admin Login Portal</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © 2026 Econex Club • Hassiba Ben Bouali University of Chlef. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors cursor-pointer bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
