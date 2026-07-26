import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Building2 } from 'lucide-react';

interface ContactSectionProps {
  siteContent?: {
    contactEmail?: string;
    contactPhone?: string;
    contactAddress?: string;
  };
}

export const ContactSection: React.FC<ContactSectionProps> = ({ siteContent }) => {
  const email = siteContent?.contactEmail || "econex.club@univ-chlef.dz";
  const phone = siteContent?.contactPhone || "+213 (0) 27 72 10 10";
  const address = siteContent?.contactAddress || "Hassiba Ben Bouali University (UHBC), Hay Es-Salem, BP 78C, Chlef 02000, Algeria";

  const [form, setForm] = useState({

    name: '',
    email: '',
    faculty: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[#FF4A11] font-bold text-xs uppercase tracking-widest bg-[#FF4A11]/10 px-3.5 py-1 rounded-full">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#133A66]">
            Connect with Econex Club
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Have questions about our Youth Dialogue sessions, Port of Ténès field trips, or joining the executive team? Reach out to us!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8 bg-[#F8F9FA] p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div>
              <h3 className="text-2xl font-extrabold text-[#133A66] mb-2">
                Econex Executive Office
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Located right at the heart of Hassiba Ben Bouali University of Chlef campus.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#133A66] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-6 h-6 text-[#FF4A11]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#133A66]">Campus Location</h4>
                  <p className="text-sm text-gray-600 leading-snug mt-0.5">
                    {address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#133A66] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-6 h-6 text-[#FF4A11]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#133A66]">Email Enquiries</h4>
                  <p className="text-sm text-gray-600 leading-snug mt-0.5">
                    {email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#133A66] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-6 h-6 text-[#FF4A11]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#133A66]">Phone / Student Line</h4>
                  <p className="text-sm text-gray-600 leading-snug mt-0.5">
                    {phone}
                  </p>
                </div>
              </div>

            </div>

            {/* University Tag */}
            <div className="p-4 rounded-2xl bg-white border border-gray-200/80 flex items-center gap-3">
              <Building2 className="w-8 h-8 text-[#133A66] shrink-0" />
              <div>
                <p className="text-xs font-extrabold text-[#133A66]">Official UHBC Student Club</p>
                <p className="text-[11px] text-gray-500">Recognized by the Department of Student Affairs</p>
              </div>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#133A66]">
                  Message Received!
                </h3>
                <p className="text-gray-600 max-w-md mx-auto text-sm">
                  Thank you, <span className="font-bold text-[#133A66]">{form.name}</span>. An Econex student coordinator will get back to your email within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', faculty: '', message: '' });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-[#133A66] text-white font-bold text-sm hover:bg-[#0e2a4a] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-2xl font-extrabold text-[#133A66] mb-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Fill in your details below and our coordination team will reply promptly.
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Amina Mansouri"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. amina@univ-chlef.dz"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-2">
                    Faculty / Major
                  </label>
                  <input
                    type="text"
                    value={form.faculty}
                    onChange={(e) => setForm({ ...form, faculty: e.target.value })}
                    placeholder="e.g. Faculty of Economics & Commercial Sciences"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#133A66] uppercase tracking-wider mb-2">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can Econex Club assist you?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#133A66] focus:ring-2 focus:ring-[#133A66]/10 text-sm font-medium transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FF4A11] hover:bg-[#e03e09] text-white py-3.5 px-6 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
