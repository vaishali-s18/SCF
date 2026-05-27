import { useState, useEffect } from "react";
import { Users, Heart, Globe } from "lucide-react";

export default function ImpactCard() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      icon: Users,
      number: "10,000+",
      label: "Students Reached",
    },
    {
      icon: Heart,
      number: "500+",
      label: "Volunteers",
    },
    {
      icon: Globe,
      number: "100+",
      label: "Community Programs",
    },
  ];

  return (
    <div
      className={`fixed bottom-8 left-8 z-40 hidden lg:block transition-all duration-700 ${
        visible ? "opacity-100 animate-slide-up" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="relative bg-white/70 backdrop-blur-xl border border-white/30 rounded-3xl p-6 w-[280px] shadow-glass-lg hover:-translate-y-1 hover:shadow-premium transition-all duration-300 group">
        
        <span className="absolute top-4 right-4 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
        </span>

        
        <div className="flex items-center gap-2 mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-sage-600">
            Our Impact
          </span>
        </div>

        
        <div className="flex flex-col">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isLast = index === stats.length - 1;

            return (
              <div
                key={stat.label}
                className={`flex items-center gap-3 py-3 ${
                  !isLast ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-sage-100 to-sage-200 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-sage-600" />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900 leading-tight">
                    {stat.number}
                  </p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
