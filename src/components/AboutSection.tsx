import React from 'react';
import { Target, Lightbulb, Compass, Award, CheckCircle2, Building2 } from 'lucide-react';

interface AboutSectionProps {
  siteContent?: {
    aboutHeading?: string;
    aboutStory?: string;
    aboutMission?: string;
  };
}

export const AboutSection: React.FC<AboutSectionProps> = ({ siteContent }) => {
  const heading = siteContent?.aboutHeading || "Empowering the Next Generation of Algerian Economists & Leaders";
  const story = siteContent?.aboutStory || "Founded by passionate students at Hassiba Ben Bouali University in Chlef, Econex Club serves as a bridge between academic learning and real-world economic practice.";
  const mission = siteContent?.aboutMission || "At Econex Club, we believe that academic excellence shines brightest when coupled with practical exposure, collaborative dialogues, and leadership development.";

  const values = [

    {
      icon: <Compass className="w-6 h-6 text-[#FF4A11]" />,
      title: 'Economic Intelligence',
      description: 'Understanding regional and national economic drivers, trade mechanisms, and financial ecosystems to prepare students for career excellence.',
    },
    {
      icon: <Target className="w-6 h-6 text-[#133A66]" />,
      title: 'Youth Leadership',
      description: 'Building confident, communicative leaders equipped with critical thinking, debate skills, and strategic decision-making abilities.',
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-[#FF4A11]" />,
      title: 'Student Initiatives',
      description: 'Encouraging self-driven student projects, community workshops, and entrepreneurial ideas nurtured right on the UHBC campus.',
    },
    {
      icon: <Award className="w-6 h-6 text-[#133A66]" />,
      title: 'Practical Exploration',
      description: 'Replacing pure theory with immersive pedagogical field trips to national infrastructures like the Port of Ténès.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[#FF4A11] font-bold text-xs uppercase tracking-widest bg-[#FF4A11]/10 px-3.5 py-1 rounded-full">
            About Econex Club
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#133A66]">
            {heading}
          </h2>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            {story}
          </p>
        </div>

        {/* Grid / Story & Pillars */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Image & Campus Identity */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                alt="Students collaborating at Hassiba Ben Bouali University"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#133A66]/90 via-[#133A66]/20 to-transparent p-6 flex flex-col justify-end text-white">
                <div className="flex items-center gap-2 mb-1 text-[#FF4A11]">
                  <Building2 className="w-5 h-5" />
                  <span className="font-bold text-sm">UHBC Chlef Campus</span>
                </div>
                <h3 className="text-xl font-bold">A Vibrant Hub for Student Excellence</h3>
                <p className="text-xs text-gray-200 mt-1">Connecting students across Economics, Commerce, Law, and Engineering.</p>
              </div>
            </div>

            {/* Experience Tag */}
            <div className="absolute -bottom-6 -right-6 bg-[#133A66] text-white p-5 rounded-2xl shadow-xl hidden sm:block">
              <p className="text-2xl font-black text-[#FF4A11]">100%</p>
              <p className="text-xs font-semibold text-gray-200">Student Driven & Operated</p>
            </div>
          </div>

          {/* Right Column: Mission Points */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-2xl font-extrabold text-[#133A66]">
              Our Mission at Hassiba Ben Bouali University
            </h3>
            <p className="text-gray-700 leading-relaxed text-base">
              {mission}
            </p>


            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#FF4A11] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-gray-800">
                  <span className="text-[#133A66] font-bold">Leadership Development:</span> Workshops on communication, public speaking, negotiation, and teamwork.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#FF4A11] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-gray-800">
                  <span className="text-[#133A66] font-bold">Field Trips & Direct Industry Access:</span> Organizing technical visits to commercial ports, trade forums, and regional factories.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#FF4A11] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-gray-800">
                  <span className="text-[#133A66] font-bold">Youth Dialogue & Debates:</span> Encouraging intellectual curiosity and student-led forums on pressing economic matters.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {values.map((v, i) => (
            <div
              key={i}
              className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-100 hover:border-[#133A66]/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-left space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center">
                {v.icon}
              </div>
              <h4 className="text-lg font-bold text-[#133A66]">{v.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
