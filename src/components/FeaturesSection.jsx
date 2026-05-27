import React, { useEffect, useRef } from 'react';
import { BookOpen, Code2, Users, ArrowUpRight, Layers } from 'lucide-react';

const programs = [
  {
    icon: BookOpen,
    title: 'Education & Skill Development',
    description:
      'Comprehensive programs designed to enhance academic knowledge, practical skills, and career readiness for the modern world.',
    accentFrom: 'from-sage-400',
    accentTo: 'to-sage-600',
    borderGradient: 'from-sage-400 via-sage-500 to-sage-600',
    linkColor: 'text-sage-600',
  },
  {
    icon: Code2,
    title: 'Digital Initiatives',
    description:
      'Cutting-edge digital literacy, coding workshops, and tech training programs to prepare students for the future of work.',
    accentFrom: 'from-accent-green',
    accentTo: 'to-accent-lime',
    borderGradient: 'from-accent-green via-accent-lime to-accent-mint',
    linkColor: 'text-sage-600',
  },
  {
    icon: Users,
    title: 'Community Impact',
    description:
      'Meaningful volunteer opportunities and community projects that create lasting, measurable change in local communities.',
    accentFrom: 'from-forest',
    accentTo: 'to-forest-light',
    borderGradient: 'from-forest-dark via-forest to-forest-light',
    linkColor: 'text-sage-600',
  },
];

function FeatureCard({ icon: Icon, title, description, accentFrom, accentTo, borderGradient, linkColor }) {
  return (
    <div className="animate-on-scroll">
      <div className="group glass-card rounded-3xl p-8 lg:p-10 relative overflow-hidden hover:-translate-y-2 hover:shadow-premium transition-all duration-500 h-full flex flex-col">
        
        <div
          className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${borderGradient}`}
          aria-hidden="true"
        />

        <div
          className={`w-16 h-16 bg-gradient-to-br ${accentFrom} ${accentTo} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
        >
          <Icon size={30} className="text-white" />
        </div>

        
        <h3 className="font-display text-2xl font-bold text-gray-900 mt-6">
          {title}
        </h3>

        
        <p className="text-gray-500 leading-relaxed mt-3 flex-1">
          {description}
        </p>

        
        <div className={`flex items-center gap-2 ${linkColor} font-semibold mt-6 cursor-pointer group-hover:gap-3 transition-all duration-300`}>
          <span>Learn More</span>
          <ArrowUpRight
            size={18}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="programs" className="py-28 lg:py-36 bg-white">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20"
      >
       
        <div className="text-center animate-on-scroll">
          
          <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-700 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <Layers size={14} />
            OUR PROGRAMS
          </div>

          
          <h2 className="font-display text-display-sm md:text-display-md lg:text-display-lg text-gray-900 font-bold mt-6">
            Three Pillars of
            <br />
            <span className="gradient-text">Excellence</span>
          </h2>

          
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-6">
            We offer comprehensive programs designed to empower students through
            education, technology, and community engagement.
          </p>
        </div>

        
        <div className="grid md:grid-cols-3 gap-8 mt-20 stagger-children">
          {programs.map((program) => (
            <FeatureCard key={program.title} {...program} />
          ))}
        </div>

        
        <div className="mt-20 text-center animate-on-scroll">
          <p className="text-lg text-gray-500 mb-6">
            Ready to join a community of changemakers?
          </p>
          <button className="btn-primary">Explore All Programs</button>
        </div>
      </div>
    </section>
  );
}
