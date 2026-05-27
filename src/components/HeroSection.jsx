import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/hero-bg.png)' }}
      />

    
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-accent-green/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-accent-green/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-16 left-1/3 w-80 h-80 bg-accent-green/10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center pt-32 pb-24">
        
        <div
          className={`mb-8 transition-all duration-700 ease-out ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0s' }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white/90 bg-white/10 backdrop-blur-md border border-white/20 shadow-glass">
            <Sparkles size={14} className="text-accent-green" />
            Empowering Since 2020
          </span>
        </div>

        
        <div
          className={`max-w-5xl mb-8 transition-all duration-700 ease-out ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <h1 className="font-display font-bold text-4xl md:text-display-md lg:text-display-xl text-white leading-tight">
            Empowering Young Minds,
            <br />
            <span className="text-accent-green">Creating Opportunities</span>
            <br />
            For Every Dream
          </h1>
        </div>

       
        <div
          className={`max-w-2xl mx-auto mb-12 transition-all duration-700 ease-out ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.4s' }}
        >
          <p className="text-lg md:text-xl text-white/80 leading-relaxed">
            We believe talent should not be judged only by experience. Our
            mission is to provide comprehensive education, digital initiatives,
            and community-driven programs that empower every student to learn,
            grow, and build confidence.
          </p>
        </div>

        
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 ease-out ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <button className="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-accent-green to-sage-400 text-forest-dark font-semibold rounded-full px-8 py-4 text-base transition-all duration-300 hover:shadow-glow hover:scale-[1.03] active:scale-[0.98]">
            Become a Volunteer
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
          <button className="inline-flex items-center justify-center border-2 border-white/40 text-white rounded-full px-8 py-4 text-base font-semibold transition-all duration-300 hover:bg-white/10 hover:border-white/60 active:scale-[0.98]">
            Learn More
          </button>
        </div>
      </div>

      
    </section>
  );
}
