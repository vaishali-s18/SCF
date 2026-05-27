import React, { useEffect, useRef } from 'react';
import { Heart, Lightbulb, Target, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Community First',
    description: 'Building strong bonds through shared learning and mutual support',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Growth',
    description: 'Fostering creativity and continuous learning through modern approaches',
  },
  {
    icon: Target,
    title: 'Impact Driven',
    description: 'Measurable, meaningful change through dedicated programs and partnerships',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const targets = section.querySelectorAll(
      '.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right'
    );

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

    targets.forEach((el) => observer.observe(el));

    return () => {
      targets.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 lg:py-36 bg-cream-100"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
       
        <div className="text-center animate-on-scroll">
          
          <span className="inline-flex items-center gap-1.5 bg-sage-100 text-sage-700 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <Heart size={12} className="fill-sage-500 text-sage-500" />
            About Us
          </span>

          
          <h2 className="font-display text-display-sm md:text-display-md lg:text-display-lg text-gray-900 font-bold mt-6">
            Talent Should Never Be
            <br />
            Judged By Experience Alone
          </h2>

         
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-6">
            We believe every student deserves opportunities to learn, grow, and
            build the confidence to pursue their dreams—regardless of their
            background.
          </p>
        </div>

        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mt-20">
          
          <div className="animate-on-scroll-left">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="/about-img.png"
                alt="About She Can Foundation"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />

              
              <div className="absolute bottom-5 right-5 glass-card rounded-2xl p-4 flex items-center gap-2.5 shadow-glass">
                <div className="w-9 h-9 bg-gradient-to-br from-sage-400 to-sage-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles size={16} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-gray-900 pr-1">
                  15+ Years of Impact
                </span>
              </div>
            </div>
          </div>

          
          <div className="animate-on-scroll-right">
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">
              Our Mission
            </h3>

            <p className="text-gray-600 text-lg leading-relaxed mt-4">
              She Can Foundation empowers young minds by providing accessible
              education, digital skill development, and meaningful volunteer
              opportunities. We create a supportive ecosystem where every student
              can discover their potential and contribute to their community.
            </p>

            
            <div className="mt-8 space-y-5">
              {features.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex gap-4 items-start group transition-transform duration-300 hover:translate-x-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-sage-100 to-sage-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon size={22} className="text-sage-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{title}</h4>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
