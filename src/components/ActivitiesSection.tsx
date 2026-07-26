import React, { useState } from 'react';
import { Compass, Calendar, MapPin, ArrowRight, Sparkles, CheckCircle2, X } from 'lucide-react';
import { ACTIVITIES_DATA } from '../data/activities';
import { ActivityCardData } from '../types';

interface ActivitiesSectionProps {
  onOpenJoinModal: () => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ onOpenJoinModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalData, setActiveModalData] = useState<ActivityCardData | null>(null);

  const categories = [
    { id: 'all', label: 'All Initiatives' },
    { id: 'dialogue', label: 'Youth Dialogue' },
    { id: 'field-trip', label: 'Field Trips' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'event', label: 'Events' },
  ];

  const filteredActivities =
    selectedCategory === 'all'
      ? ACTIVITIES_DATA
      : ACTIVITIES_DATA.filter((a) => a.category === selectedCategory);

  return (
    <section id="activities" className="py-20 bg-[#F8F9FA] relative border-y border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-[#FF4A11] font-bold text-xs uppercase tracking-widest bg-[#FF4A11]/10 px-3.5 py-1 rounded-full">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#133A66]">
            Our Key Initiatives
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Empowering students at Hassiba Ben Bouali University through interactive dialogue, real-world field visits, and skill development.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#133A66] text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col group text-left"
            >
              {/* Card Image */}
              <div className="relative h-60 overflow-hidden bg-gray-100">
                <img
                  src={act.image}
                  alt={act.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#133A66]/90 text-white font-bold text-xs backdrop-blur-xs shadow-xs">
                    {act.categoryLabel}
                  </span>
                </div>

                {/* Subtitle / Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-extrabold leading-tight text-white drop-shadow-xs">
                    {act.title}
                  </h3>
                  <p className="text-xs text-gray-200 font-medium line-clamp-1 mt-1">
                    {act.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {act.description}
                </p>

                {/* Meta details */}
                <div className="space-y-2 pt-2 border-t border-gray-100 text-xs font-semibold text-gray-500">
                  {act.date && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-4 h-4 text-[#FF4A11]" />
                      <span>{act.date}</span>
                    </div>
                  )}
                  {act.location && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-4 h-4 text-[#133A66]" />
                      <span className="truncate">{act.location}</span>
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalData(act)}
                    className="inline-flex items-center gap-1.5 text-[#133A66] hover:text-[#FF4A11] font-bold text-sm transition-colors cursor-pointer"
                  >
                    <span>View Highlights</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onOpenJoinModal}
                    className="bg-[#FF4A11]/10 hover:bg-[#FF4A11] text-[#FF4A11] hover:text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                  >
                    Participate
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {activeModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 relative max-h-[90vh] flex flex-col">
            
            {/* Header image */}
            <div className="relative h-48 sm:h-64 bg-gray-900 shrink-0">
              <img
                src={activeModalData.image}
                alt={activeModalData.title}
                className="w-full h-full object-cover opacity-85"
              />
              <button
                onClick={() => setActiveModalData(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-3 py-1 rounded-full bg-[#FF4A11] text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                  {activeModalData.categoryLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  {activeModalData.title}
                </h3>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-left">
              <div>
                <h4 className="text-sm uppercase font-bold text-gray-400 tracking-wider mb-1">
                  Overview
                </h4>
                <p className="text-gray-800 text-base leading-relaxed">
                  {activeModalData.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm uppercase font-bold text-gray-400 tracking-wider mb-3">
                  Key Initiative Highlights
                </h4>
                <div className="space-y-2.5">
                  {activeModalData.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-[#F8F9FA] p-3 rounded-xl border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 text-[#FF4A11] shrink-0 mt-0.5" />
                      <p className="text-sm font-semibold text-gray-700">{h}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#133A66]/5 p-4 rounded-2xl border border-[#133A66]/10">
                <h4 className="text-sm font-bold text-[#133A66] mb-1">
                  Expected Impact & Student Growth
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {activeModalData.keyTakeaways}
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-gray-100">
                <button
                  onClick={() => setActiveModalData(null)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setActiveModalData(null);
                    onOpenJoinModal();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#FF4A11] hover:bg-[#e03e09] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Join This Initiative</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
