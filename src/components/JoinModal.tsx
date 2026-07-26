import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, UserCheck } from 'lucide-react';
import { JoinFormData } from '../types';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSubmission?: (data: JoinFormData) => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose, onAddSubmission }) => {
  const [formData, setFormData] = useState<JoinFormData>({
    fullName: '',
    email: '',
    phone: '',
    universityId: '',
    department: 'Economics & Commercial Sciences',
    academicYear: 'L2 (Licence 2nd Year)',
    motivation: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.email && formData.universityId) {
      if (onAddSubmission) {
        onAddSubmission({
          ...formData,
          id: 'app-' + Date.now(),
          submittedAt: new Date().toISOString(),
        });
      }
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      universityId: '',
      department: 'Economics & Commercial Sciences',
      academicYear: 'L2 (Licence 2nd Year)',
      motivation: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 relative max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#133A66] p-6 text-white relative shrink-0">
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-[#FF4A11] font-bold text-xs uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Join Econex Club</span>
          </div>
          <h3 className="text-2xl font-extrabold text-white">
            Become an Active Member
          </h3>
          <p className="text-xs text-gray-200 mt-1">
            Hassiba Ben Bouali University of Chlef • Academic Year 2026
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 text-left">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <UserCheck className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-extrabold text-[#133A66]">
                Welcome to Econex Family!
              </h4>
              <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-[#133A66]">{formData.fullName}</span>! Your membership application has been received. Our team will contact you at <span className="font-semibold text-[#FF4A11]">{formData.email}</span> with details on our next Youth Dialogue session!
              </p>
              <div className="pt-4">
                <button
                  onClick={resetAndClose}
                  className="px-6 py-3 rounded-xl bg-[#133A66] hover:bg-[#0e2a4a] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Return to Landing Page
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full Student Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    Student Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@univ-chlef.dz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    UHBC Student Card ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.universityId}
                    onChange={(e) => setFormData({ ...formData, universityId: e.target.value })}
                    placeholder="e.g. 202638012345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="06 XX XX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    Faculty / Specialty
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium bg-white"
                  >
                    <option value="Economics & Commercial Sciences">Economics & Commercial Sciences</option>
                    <option value="Management & Finance">Management & Finance</option>
                    <option value="Law & Political Science">Law & Political Science</option>
                    <option value="Engineering & Technology">Engineering & Technology</option>
                    <option value="Foreign Languages & Literature">Foreign Languages & Literature</option>
                    <option value="Other UHBC Faculty">Other UHBC Faculty</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                    Academic Level
                  </label>
                  <select
                    value={formData.academicYear}
                    onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium bg-white"
                  >
                    <option value="L1 (Licence 1st Year)">L1 (Licence 1st Year)</option>
                    <option value="L2 (Licence 2nd Year)">L2 (Licence 2nd Year)</option>
                    <option value="L3 (Licence 3rd Year)">L3 (Licence 3rd Year)</option>
                    <option value="M1 (Master 1st Year)">M1 (Master 1st Year)</option>
                    <option value="M2 (Master 2nd Year)">M2 (Master 2nd Year)</option>
                    <option value="Doctorate Candidate">Doctorate Candidate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-1.5">
                  Short Motivation / Expectations
                </label>
                <textarea
                  rows={2}
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  placeholder="Why do you wish to join Econex Club?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium resize-none"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full bg-[#FF4A11] hover:bg-[#e03e09] text-white py-3.5 px-6 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Submit Membership Registration</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
