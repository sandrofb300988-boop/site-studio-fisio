import React from 'react';
import { Facebook, Instagram, Star } from 'lucide-react';
import { ADDRESS, NAV_ITEMS, PHONE_DISPLAY, LOGO_SRC } from '../constants';

const Footer: React.FC = () => {
  // Smooth scroll handler (same logic as Header)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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

  return (
    <footer className="bg-secondary-900 text-gray-300 py-16 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
               {/* Footer Logo - User provided image */}
               <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center overflow-hidden">
                  <img 
                    src={LOGO_SRC} 
                    alt="Studio Fisio & Pilates" 
                    className="w-full h-full object-contain"
                  />
               </div>
               <div className="flex flex-col">
                  <span className="text-white font-serif font-medium leading-none">STUDIO</span>
                  <span className="text-primary-500 font-bold text-xs tracking-widest uppercase">FISIO & PILATES</span>
               </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Pilates e Fisioterapia para transformar seu corpo e sua saúde com atendimento humanizado e profissional.
            </p>
            <div className="inline-flex items-center gap-2 bg-secondary-800 px-3 py-1 rounded-full text-xs font-medium text-yellow-400 border border-secondary-700">
               <Star size={12} fill="currentColor" /> 5.0 no Google
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Links Rápidos</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href} 
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-sm hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-primary-500 rounded-full"></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contato</h4>
            <address className="not-italic text-sm text-gray-400 space-y-3">
              <p>{ADDRESS}</p>
              <p className="text-white font-medium text-base">{PHONE_DISPLAY}</p>
              <p className="inline-flex items-center gap-2 text-green-400">
                 <span className="w-2 h-2 rounded-full bg-green-500"></span> WhatsApp Disponível
              </p>
            </address>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Horário</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Segunda:</span>
                <span className="text-white">14:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Ter - Sex:</span>
                <span className="text-white">08:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sáb - Dom:</span>
                <span className="text-red-400">Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2025 Studio Fisio&Pilates. Todos os direitos reservados.</p>
          <div className="flex gap-4">
             {/* Social Media Links */}
             <a href="https://www.instagram.com/studiofisioepilatesgravatai/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Instagram size={20} /></a>
             <a href="https://www.facebook.com/studiodepilatesketritexeira/?locale=pt_BR" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
          <p className="flex items-center gap-1">
            Desenvolvido com <span className="text-green-500">💚</span> para sua saúde
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;