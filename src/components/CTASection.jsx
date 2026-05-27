import { useState, useEffect, useRef } from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 lg:py-36 bg-cream relative overflow-hidden"
    >
      
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sage-100/50 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-sage-100/50 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-sage-100/30 rounded-full blur-2xl" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Pill */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sage-100 text-sage-700 text-sm font-medium">
            <Rocket className="w-4 h-4" />
            JOIN OUR MOVEMENT
          </span>
        </div>

        
        <div
          className={`transition-all duration-700 delay-150 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-display text-display-sm md:text-display-md lg:text-display-lg font-bold text-gray-900 mt-6">
            Be Part of
            <br />
            <span className="gradient-text">The Change</span>
          </h2>
        </div>

        
        <div
          className={`transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-6">
            Whether you're a student looking to grow, a volunteer eager to make a difference,
            or an organization wanting to partner with us—we have a place for you.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 transition-all duration-700 delay-[450ms] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="btn-primary group">
            Get Started Today
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button className="btn-secondary">Learn More</button>
        </div>

        {/* Trust badges */}
        <div
          className={`flex flex-wrap justify-center gap-8 mt-12 transition-all duration-700 delay-[600ms] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm text-gray-400 flex items-center gap-1.5">
             Global Community
          </span>
          <span className="text-sm text-gray-400 flex items-center gap-1.5">
             500+ Volunteers
          </span>
          <span className="text-sm text-gray-400 flex items-center gap-1.5">
             Free Programs
          </span>
        </div>
      </div>
    </section>
  );
}
