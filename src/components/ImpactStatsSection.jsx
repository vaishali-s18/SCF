import { useState, useEffect, useRef } from 'react';
import { TrendingUp } from 'lucide-react';

const stats = [
  { value: 10000, label: 'Students Reached' },
  { value: 500, label: 'Active Volunteers' },
  { value: 100, label: 'Community Programs' },
  { value: 25, label: 'Partner Organizations' },
];

function formatNumber(num) {
  if (num >= 1000) {
    return num.toLocaleString();
  }
  return num.toString();
}

function AnimatedStat({ value, label, isVisible, delay }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, value, delay]);

  return (
    <div className="border-l-2 border-accent-green/30 pl-6 max-sm:border-l-0 max-sm:pl-0 max-sm:text-center">
      <div className="text-5xl lg:text-6xl font-display font-bold text-white">
        {formatNumber(count)}
        <span className="text-accent-green">+</span>
      </div>
      <p className="text-white/60 text-sm mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default function ImpactStatsSection() {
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
      id="impact"
      ref={sectionRef}
      className="py-28 lg:py-36 bg-gradient-to-br from-forest-dark via-forest to-sage-800 relative overflow-hidden"
    >
      
      <div className="absolute top-20 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -right-40 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/[0.03] rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-white/80 text-sm font-medium border border-white/10">
            <TrendingUp className="w-4 h-4" />
            OUR IMPACT
          </span>

          <h2 className="text-white font-display text-display-sm md:text-display-md lg:text-display-lg font-bold mt-6">
            Creating Real,
            <br />
            <span className="text-accent-green">Measurable Change</span>
          </h2>
        </div>

        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mt-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <AnimatedStat
                value={stat.value}
                label={stat.label}
                isVisible={isVisible}
                delay={300 + index * 150}
              />
            </div>
          ))}
        </div>

        
        <div
          className={`mt-20 transition-all duration-700 delay-[900ms] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-white/[0.08] backdrop-blur-sm border border-white/10 rounded-3xl p-10 lg:p-14 text-center">
            
            <div className="text-accent-green/20 text-8xl font-serif leading-none mb-4 select-none">
            
            </div>

            <p className="text-xl text-white/90 leading-relaxed font-light max-w-3xl mx-auto">
              Through dedicated efforts and community support, She Can Foundation has transformed
              thousands of lives—creating pathways to education, personal growth, and meaningful
              contribution to society.
            </p>

            <div className="text-accent-green/20 text-8xl font-serif leading-none mt-4 select-none">
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
