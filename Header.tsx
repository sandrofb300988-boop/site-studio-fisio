import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, WHATSAPP_NUMBER, LOGO_SRC } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      // Offset for fixed header (approx 90px)
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá, gostaria de agendar uma aula experimental.`;

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo - Non-clickable */}
        <div className="group cursor-default">
          <div className={`flex items-center gap-3 transition-colors`}>
            {/* User provided logo image */}
            <div className={`relative w-16 h-16 flex-shrink-0 flex items-center justify-center rounded-full overflow-hidden ${isScrolled ? '' : 'bg-white/90 backdrop-blur-sm shadow-sm'}`}>
              <img 
                src={LOGO_SRC} 
                alt="Studio Fisio & Pilates" 
                className="w-full h-full object-contain"
              />
            </div>
            
            <div className="flex flex-col">
              <span className={`font-serif text-xl tracking-wide leading-none font-medium ${isScrolled ? 'text-secondary-900' : 'text-secondary-900 md:text-white md:drop-shadow-md'}`}>STUDIO</span>
              <span className={`font-sans font-bold text-xs tracking-[0.2em] uppercase ${isScrolled ? 'text-[#0f766e]' : 'text-[#0f766e] md:text-primary-100 md:drop-shadow-sm'}`}>FISIO & PILATES</span>
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-sm font-medium hover:text-primary-500 transition-colors ${isScrolled ? 'text-secondary-600' : 'text-white drop-shadow-sm hover:text-primary-200'}`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            Agendar Aula
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-secondary-800"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} className={!isScrolled && !isOpen ? 'text-secondary-800 md:text-white' : ''} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full pt-24 px-6 gap-6">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-2xl font-medium text-secondary-800 border-b border-gray-100 pb-4"
            >
              {item.label}
            </a>
          ))}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-primary-500 text-white text-center py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <Phone size={20} /> Agendar Aula Experimental
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;