import React from 'react';
import { Compass, Users, MapPin, Award, ArrowRight, Sparkles, TrendingUp, BookOpen, Building2, CheckCircle2 } from 'lucide-react';
import { NavSection } from '../types';
import { EconexLogo } from './EconexLogo';

interface HeroProps {
  onNavigate: (section: NavSection) => void;
  onOpenJoinModal: () => void;
  siteContent?: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroBadge?: string;
  };
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenJoinModal, siteContent }) => {
  const badgeText = siteContent?.heroBadge || "Hassiba Ben Bouali University of Chlef";
  const titleText = siteContent?.heroTitle || "Empowering Youth, Inspiring Economic Leadership";
  const subtitleText = siteContent?.heroSubtitle || "Welcome to ECONEX CLUB at Hassiba Ben Bouali University (UHBC). We foster student excellence through academic debates, leadership development, economic intelligence, and pedagogical field trips.";

  const handleScrollToActivities = () => {
    onNavigate('activities');
    const el = document.getElementById('activities');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-white overflow-hidden border-b border-gray-200/60"
    >
      {/* Background Decorative Lighting */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-[30rem] h-[30rem] rounded-full bg-[#133A66]/10 blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-[30rem] h-[30rem] rounded-full bg-[#FF4A11]/10 blur-3xl" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(#133A66 0.8px, transparent 0.8px)`,
            backgroundSize: '28px 28px',
            opacity: 0.06,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Main Hero Text Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* University & Official Club Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-gray-200/80 shadow-xs hover:border-[#133A66]/30 transition-all">
              <EconexLogo size={26} showText={false} />
              <div className="h-4 w-px bg-gray-200" />
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#133A66]">
                <Building2 className="w-4 h-4 text-[#FF4A11]" />
                <span>{badgeText}</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#133A66] tracking-tight leading-[1.12]">
              {titleText}
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-gray-700 font-normal leading-relaxed max-w-2xl">
              {subtitleText}
            </p>


            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenJoinModal}
                className="bg-[#FF4A11] hover:bg-[#e03e09] text-white font-extrabold px-8 py-4 rounded-2xl shadow-lg shadow-[#FF4A11]/20 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer flex items-center justify-center gap-3 text-sm sm:text-base"
              >
                <Sparkles className="w-5 h-5" />
                <span>Join Econex Club</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </button>

              <button
                onClick={handleScrollToActivities}
                className="bg-white hover:bg-gray-50 text-[#133A66] font-bold px-7 py-4 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-all duration-200 text-center cursor-pointer flex items-center justify-center gap-2.5 text-sm sm:text-base"
              >
                <Compass className="w-5 h-5 text-[#FF4A11]" />
                <span>Explore Activities</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 border-t border-gray-200/80 grid grid-cols-3 gap-4 text-left">
              <div className="p-3 rounded-2xl bg-white/60 border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#133A66]">500+</p>
                <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-0.5">Active UHBC Members</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/60 border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#FF4A11]">20+</p>
                <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-0.5">Annual Initiatives</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/60 border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#133A66]">15+</p>
                <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-0.5">Field Trips & Visits</p>
              </div>
            </div>

          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Container */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200/80 space-y-5 relative z-10">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                      <EconexLogo size={36} showText={false} />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#133A66]">Econex Club Hub</h3>
                      <p className="text-xs text-gray-500 font-medium">UHBC Student Life & Intelligence</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200/60 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Active 2026
                  </span>
                </div>

                {/* Highlight Featured Project */}
                <div className="relative rounded-2xl overflow-hidden group shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
                    alt="Econex Student Workshop"
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#133A66]/90 via-[#133A66]/40 to-transparent flex flex-col justify-end p-5 text-white">
                    <span className="inline-block px-3 py-1 rounded-md bg-[#FF4A11] text-xs font-extrabold w-fit mb-1.5 shadow-xs">
                      Key Initiative
                    </span>
                    <h4 className="text-lg font-extrabold leading-snug">Youth Dialogue & Field Explorations</h4>
                    <p className="text-xs text-gray-200 mt-1 line-clamp-2">Connecting academic theories with commercial realities at Port of Ténès.</p>
                  </div>
                </div>

                {/* Feature Bullet items */}
                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-gray-700">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-gray-100">
                    <Users className="w-4 h-4 text-[#133A66]" />
                    <span>Peer Mentorship</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-gray-100">
                    <MapPin className="w-4 h-4 text-[#FF4A11]" />
                    <span>Economic Trips</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-gray-100">
                    <BookOpen className="w-4 h-4 text-[#133A66]" />
                    <span>Youth Debates</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-gray-100">
                    <Award className="w-4 h-4 text-[#FF4A11]" />
                    <span>Skill Growth</span>
                  </div>
                </div>

              </div>

              {/* Decorative Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-200/80 flex items-center gap-3.5 z-20 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-[#FF4A11]/10 text-[#FF4A11] flex items-center justify-center font-bold shrink-0">
                  📍
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold text-[#133A66]">Next Field Exploration</p>
                  <p className="text-[11px] font-semibold text-gray-500">Commercial Port of Ténès</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
