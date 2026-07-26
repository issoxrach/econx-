import React from 'react';
import { Printer, X, Shield, Building2, CheckCircle2, User, Calendar, FileText } from 'lucide-react';
import { JoinFormData } from '../types';
import { EconexLogo } from './EconexLogo';

interface PrintableApplicationModalProps {
  application: JoinFormData | null;
  onClose: () => void;
}

export const PrintableApplicationModal: React.FC<PrintableApplicationModalProps> = ({
  application,
  onClose,
}) => {
  if (!application) return null;

  const handlePrint = () => {
    window.print();
  };

  // Extract first and last name if not explicitly split
  const nameParts = application.fullName.trim().split(' ');
  const firstName = application.firstName || nameParts[0] || '';
  const lastName = application.lastName || nameParts.slice(1).join(' ') || '';

  const formattedDate = application.submittedAt
    ? new Date(application.submittedAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });

  const serialNumber = `EC-UHBC-${(application.id || '202601').replace(/\D/g, '').slice(-6)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white print:static print:block">
      
      {/* Container Box */}
      <div className="bg-white rounded-3xl max-w-4xl w-full my-auto shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[95vh] print:max-h-none print:shadow-none print:border-none print:w-full print:max-w-none">
        
        {/* NON-PRINTABLE TOP TOOLBAR */}
        <div className="bg-[#133A66] text-white p-4 px-6 flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#FF4A11]">
              <Printer className="w-5 h-5 text-[#FF4A11]" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">
                Official Membership Application Document
              </h3>
              <p className="text-xs text-gray-300">
                Print preview or save as PDF for student archives
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-[#FF4A11] hover:bg-[#e03e09] text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE A4 APPLICATION DOCUMENT BODY */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-white print:p-0 print:overflow-visible">
          
          <div
            id="printable-application-document"
            className="max-w-[210mm] mx-auto bg-white p-8 sm:p-12 border border-gray-300 rounded-xl print:border-none print:p-0 print:m-0 text-gray-900 font-sans text-left space-y-6"
          >
            {/* OFFICIAL HEADER SECTION */}
            <div className="border-b-2 border-[#133A66] pb-6">
              <div className="flex items-start justify-between gap-4">
                
                {/* Left: Algerian Republic & University Title */}
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                    People's Democratic Republic of Algeria
                  </p>
                  <p className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                    Ministry of Higher Education and Scientific Research
                  </p>
                  <h1 className="text-base font-extrabold text-[#133A66] uppercase tracking-tight pt-1">
                    Hassiba Ben Bouali University of Chlef (UHBC)
                  </h1>
                  <p className="text-xs font-bold text-[#FF4A11] uppercase tracking-widest">
                    Faculty of Economic, Commercial & Management Sciences
                  </p>
                  <p className="text-[11px] font-semibold text-gray-500">
                    Department of Student Activities & Leadership • Econex Club Bureau
                  </p>
                </div>

                {/* Right: Official Emblem & Serial */}
                <div className="text-right shrink-0 flex flex-col items-end">
                  <EconexLogo size={52} showText={false} />
                  <span className="mt-2 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-[#133A66] border border-gray-300">
                    REF: {serialNumber}
                  </span>
                  <span className="text-[10px] text-gray-500 mt-0.5">
                    Date: {formattedDate}
                  </span>
                </div>

              </div>
            </div>

            {/* DOCUMENT TITLE BADGE */}
            <div className="text-center py-2 bg-gradient-to-r from-[#133A66] via-[#1a4a80] to-[#133A66] text-white rounded-lg shadow-xs">
              <h2 className="text-base font-black tracking-wider uppercase">
                Official Student Membership Application Form
              </h2>
              <p className="text-[10px] font-medium text-gray-200">
                Academic Year 2025 / 2026 • Econex Executive Committee
              </p>
            </div>

            {/* APPLICANT PERSONAL DETAILS TABLE */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#133A66] border-b border-gray-200 pb-1 uppercase tracking-wider">
                <User className="w-4 h-4 text-[#FF4A11]" />
                <span>Section I: Personal & Academic Identification</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">First Name (Prénom)</span>
                  <span className="font-extrabold text-[#133A66] text-sm">{firstName || '—'}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">Last Name (Nom)</span>
                  <span className="font-extrabold text-[#133A66] text-sm">{lastName || '—'}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">UHBC Student Card ID Number</span>
                  <span className="font-mono font-extrabold text-[#133A66] text-sm">{application.universityId}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">Phone Number</span>
                  <span className="font-bold text-gray-800">{application.phone || 'Not provided'}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 col-span-2 sm:col-span-1">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">Student Email Address</span>
                  <span className="font-bold text-[#133A66]">{application.email}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 col-span-2 sm:col-span-1">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">Academic Level</span>
                  <span className="font-bold text-[#FF4A11]">{application.academicYear}</span>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 col-span-2">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase">Faculty / Field of Study (Department)</span>
                  <span className="font-extrabold text-gray-900">{application.department}</span>
                </div>
              </div>
            </div>

            {/* CLUB PREFERENCES & MOTIVATION */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#133A66] border-b border-gray-200 pb-1 uppercase tracking-wider">
                <FileText className="w-4 h-4 text-[#FF4A11]" />
                <span>Section II: Club Engagement & Motivation Statement</span>
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-h-24">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                    Motivation Statement & Expectations
                  </span>
                  <p className="text-xs text-gray-800 leading-relaxed italic whitespace-pre-line">
                    "{application.motivation || 'The applicant expressed strong interest in participating in Youth Dialogue sessions, economic intelligence workshops, and university field visits to commercial infrastructures like Port of Ténès.'}"
                  </p>
                </div>
              </div>
            </div>

            {/* OFFICIAL STATUS & SIGNATURE STAMP BOXES */}
            <div className="pt-4 space-y-4">
              <div className="p-3 rounded-lg bg-gray-100 border border-gray-300 text-[11px] text-gray-700 flex items-center justify-between">
                <span>
                  <strong>Application Status:</strong>{' '}
                  <span
                    className={`font-extrabold uppercase px-2 py-0.5 rounded text-[10px] ${
                      application.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : application.status === 'Rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {application.status || 'Verified & Pending Bureau Approval'}
                  </span>
                </span>

                <span className="font-mono text-[10px] text-gray-500">
                  UHBC Stamp Verification ID: {serialNumber}
                </span>
              </div>

              {/* Official Signatures Table */}
              <div className="grid grid-cols-3 gap-4 pt-6 text-center text-xs">
                
                {/* Box 1: Student Signature */}
                <div className="p-3 border border-gray-300 rounded-lg h-32 flex flex-col justify-between">
                  <span className="font-bold text-[#133A66] text-[10px] uppercase">
                    Applicant Signature
                  </span>
                  <div className="text-[10px] text-gray-400 italic">
                    I declare the above details are accurate
                  </div>
                  <div className="border-t border-dashed border-gray-400 pt-1 text-[9px] text-gray-500">
                    Student Signature & Date
                  </div>
                </div>

                {/* Box 2: Club President */}
                <div className="p-3 border border-gray-300 rounded-lg h-32 flex flex-col justify-between">
                  <span className="font-bold text-[#133A66] text-[10px] uppercase">
                    Econex Club President
                  </span>
                  <div className="text-xs font-bold text-[#133A66]">
                    Issam Rachedi
                  </div>
                  <div className="border-t border-dashed border-gray-400 pt-1 text-[9px] text-gray-500">
                    Bureau Approval & Signature
                  </div>
                </div>

                {/* Box 3: Faculty Advisor & Seal */}
                <div className="p-3 border border-gray-300 rounded-lg h-32 flex flex-col justify-between relative bg-gray-50/50">
                  <span className="font-bold text-[#133A66] text-[10px] uppercase">
                    UHBC Faculty Advisor / Cachet
                  </span>
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#133A66]/30 mx-auto flex items-center justify-center text-[8px] text-gray-400 uppercase font-bold">
                    Official Stamp
                  </div>
                  <div className="border-t border-dashed border-gray-400 pt-1 text-[9px] text-gray-500">
                    Faculty Seal & Visa
                  </div>
                </div>

              </div>
            </div>

            {/* FOOTER DISCLOSURE */}
            <div className="pt-6 border-t border-gray-200 text-center text-[9px] text-gray-500 space-y-0.5">
              <p className="font-bold">ECONEX CLUB • HASSIBA BEN BOUALI UNIVERSITY OF CHLEF (UHBC)</p>
              <p>Hay Es-Salem, BP 78C, Chlef 02000, Algeria • Email: econex.club@univ-chlef.dz</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
