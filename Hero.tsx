import React from 'react';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Hero: React.FC = () => {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá, gostaria de agendar uma aula experimental.`;

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          /* Increased resolution to w=2400 and quality to q=90 for maximum sharpness */
          src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2400&q=90" 
          alt="Instrutora de Pilates auxiliando aluna no reformer" 
          className="w-full h-full object-cover"
        />
        {/* Modern Gradient Overlay - Adjusted transparency for image clarity */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/90 via-secondary-900/60 to-secondary-900/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 pt-20">
        <div className="max-w-4xl text-white">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm font-semibold tracking-wide backdrop-blur-sm">
              <Star size={14} fill="currentColor" /> Nota 5,0 no Google
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Pilates e Fisioterapia para <br/>
            <span className="text-primary-400">Transformar seu Corpo</span> e sua Saúde
          </h1>
          
          <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-2xl font-light drop-shadow-md">
            Atendimento personalizado, profissionais qualificados e evolução real para todas as idades. Recupere sua mobilidade, elimine dores e conquiste qualidade de vida.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2 group"
            >
              Agendar Aula Experimental
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Falar pelo WhatsApp
            </a>
          </div>

          <p className="text-sm text-primary-200 font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-400"></span>
            Primeira aula experimental • Sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;