import React from 'react';
import { Shield, Mail, Linkedin, Award, Users, Star, GraduationCap } from 'lucide-react';
import { ClubLeader } from '../types';

export const INITIAL_LEADERS: ClubLeader[] = [
  {
    id: 'leader-1',
    name: 'Issam Rachedi',
    role: 'Club President & Co-Founder',
    department: 'Economics & Financial Sciences',
    year: 'M2 (Master 2nd Year)',
    bio: 'Pioneering student leadership at UHBC, driving economic research workshops, youth dialogues, and strategic university partnerships.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    email: 'i.rachedi@univ-chlef.dz',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'leader-2',
    name: 'Amira Benali',
    role: 'Vice President & Operations',
    department: 'Management & Commercial Sciences',
    year: 'M1 (Master 1st Year)',
    bio: 'Oversees internal club logistics, member onboarding, and event execution for all major university debate forums.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    email: 'a.benali@univ-chlef.dz',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'leader-3',
    name: 'Dr. Mohamed Amine',
    role: 'Faculty Advisor & Mentor',
    department: 'Faculty of Economic Sciences (UHBC)',
    bio: 'Senior Lecturer and Academic Supervisor guiding Econex Club initiatives, field trips, and port research projects.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    email: 'm.amine@univ-chlef.dz',
    isFacultyAdvisor: true,
  },
  {
    id: 'leader-4',
    name: 'Yassine Khelifi',
    role: 'Head of Pedagogical Field Trips',
    department: 'International Trade & Logistics',
    year: 'L3 (Licence 3rd Year)',
    bio: 'Coordinates on-site field visits to maritime hubs like Port of Ténès and regional commercial authorities.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    email: 'y.khelifi@univ-chlef.dz',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'leader-5',
    name: 'Sarah Mahfoud',
    role: 'Head of Communications & Media',
    department: 'Marketing & Digital Communication',
    year: 'L3 (Licence 3rd Year)',
    bio: 'Manages Econex Club digital presence, official bulletin publications, and public relations at UHBC.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    email: 's.mahfoud@univ-chlef.dz',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'leader-6',
    name: 'Othmane Zerrouki',
    role: 'Debates & Workshop Coordinator',
    department: 'Business Management',
    year: 'M1 (Master 1st Year)',
    bio: 'Organizes weekly Youth Dialogue sessions, public speaking challenges, and economic peer coaching.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    email: 'o.zerrouki@univ-chlef.dz',
    linkedin: 'https://linkedin.com',
  },
];

interface LeadersSectionProps {
  leaders?: ClubLeader[];
}

export const LeadersSection: React.FC<LeadersSectionProps> = ({
  leaders = INITIAL_LEADERS,
}) => {
  return (
    <section id="leaders" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#133A66]/10 text-[#133A66] text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4 text-[#FF4A11]" />
            <span>Bureau Executive & Governance</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#133A66] tracking-tight">
            Meet Our <span className="text-[#FF4A11]">Leaders</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            The dedicated team of student organizers and faculty mentors driving the vision of Econex Club at Hassiba Ben Bouali University of Chlef.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader) => (
            <div
              key={leader.id}
              className={`bg-white rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                leader.isFacultyAdvisor
                  ? 'border-[#FF4A11]/30 ring-1 ring-[#FF4A11]/20 bg-gradient-to-b from-white to-orange-50/20'
                  : 'border-gray-200/90 hover:border-[#133A66]'
              }`}
            >
              <div>
                {/* Image + Badge */}
                <div className="relative mb-5">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-64 rounded-2xl object-cover object-top shadow-sm"
                  />

                  {leader.isFacultyAdvisor ? (
                    <span className="absolute top-3 left-3 bg-[#FF4A11] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Faculty Advisor
                    </span>
                  ) : (
                    <span className="absolute top-3 left-3 bg-[#133A66] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#FF4A11]" />
                      Executive Bureau
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#133A66]">
                      {leader.name}
                    </h3>
                  </div>

                  <p className="text-xs font-bold text-[#FF4A11] uppercase tracking-wider">
                    {leader.role}
                  </p>

                  <p className="text-xs font-semibold text-gray-500">
                    {leader.department} {leader.year ? `• ${leader.year}` : ''}
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed pt-2">
                    {leader.bio}
                  </p>
                </div>
              </div>

              {/* Contact Footer */}
              <div className="pt-5 mt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                {leader.email ? (
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-1.5 text-[#133A66] font-semibold hover:text-[#FF4A11] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FF4A11]" />
                    <span>Contact</span>
                  </a>
                ) : (
                  <span className="text-gray-400">UHBC Campus</span>
                )}

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700">
                    UHBC Chlef
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
