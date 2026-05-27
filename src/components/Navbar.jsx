import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
     
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'shadow-glass border-b border-white/30'
            : 'border-b border-transparent'
        }`}
        style={{
          background: scrolled
            ? 'rgba(255, 255, 255, 0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(8px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(8px)',
        }}
      >
        
        <div className="max-w-[1400px] mx-auto flex items-center justify-between py-4 px-6 md:px-12 lg:px-20">
          
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-forest flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow duration-500">
              <span className="text-white font-display font-bold text-lg leading-none select-none">
                S
              </span>
            </div>
            <span
              className={`font-display font-bold text-lg tracking-tight hidden sm:inline transition-colors duration-500 ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              She Can Foundation
            </span>
          </a>

          
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors duration-500 group ${
                  scrolled
                    ? 'text-gray-700 hover:text-forest'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {label}
               
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] w-0 group-hover:w-full transition-all duration-300 ease-out rounded-full ${
                    scrolled
                      ? 'bg-gradient-to-r from-sage-500 to-forest'
                      : 'bg-white/80'
                  }`}
                />
              </a>
            ))}
          </div>

          
          <button className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sage-500 to-forest px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-glow active:scale-95 transition-all duration-300">
            Join the Mission
          </button>

          
          <button
            className="md:hidden relative z-50 p-2 -mr-2 rounded-xl transition-colors duration-300"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? (
              <X
                className="w-6 h-6 text-white transition-transform duration-300"
                strokeWidth={2.2}
              />
            ) : (
              <Menu
                className={`w-6 h-6 transition-colors duration-500 ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}
                strokeWidth={2.2}
              />
            )}
          </button>
        </div>
      </nav>

     
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-500 md:hidden ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-[min(85vw,360px)] md:hidden transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'rgba(30, 60, 20, 0.85)',
          backdropFilter: 'blur(24px) saturate(150%)',
          WebkitBackdropFilter: 'blur(24px) saturate(150%)',
        }}
      >
        
        <div className="flex flex-col h-full px-8 pt-24 pb-10">
          
          <div className="flex flex-col gap-2">
            {navLinks.map(({ label, href }, i) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="group flex items-center gap-3 py-3 text-white/80 hover:text-white transition-colors duration-300"
                style={{
                  transitionDelay: isOpen ? `${100 + i * 60}ms` : '0ms',
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                  transition: `opacity 400ms ease ${isOpen ? 100 + i * 60 : 0}ms, transform 400ms ease ${isOpen ? 100 + i * 60 : 0}ms, color 300ms`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="text-lg font-display font-medium tracking-wide">
                  {label}
                </span>
              </a>
            ))}
          </div>

         
          <div className="my-8 h-px bg-white/10" />

          
          <button
            onClick={closeMenu}
            className="w-full rounded-full bg-gradient-to-r from-sage-500 to-forest py-3.5 text-sm font-semibold text-white shadow-glow hover:shadow-glow active:scale-95 transition-all duration-300"
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? 'translateY(0)' : 'translateY(12px)',
              transition: `opacity 500ms ease ${isOpen ? 350 : 0}ms, transform 500ms ease ${isOpen ? 350 : 0}ms, box-shadow 300ms, scale 150ms`,
            }}
          >
            Join the Mission
          </button>

          
          <div className="mt-auto flex items-center gap-3 opacity-40">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sage-500 to-forest flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm leading-none">
                S
              </span>
            </div>
            <span className="text-white/80 text-xs font-display tracking-wider">
              She Can Foundation
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
