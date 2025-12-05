import React from 'react';
import { SERVICES, WHATSAPP_NUMBER } from '../constants';
import { ArrowRight, HelpCircle } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-secondary-50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-600 font-bold tracking-wider text-sm uppercase">Nossos Serviços</span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mt-2 mb-4">
            Soluções Personalizadas para Seu Bem-Estar
          </h2>
          <p className="text-secondary-600 text-lg">
            Oferecemos tratamentos especializados com foco em resultados reais e duradouros.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 transform hover:-translate-y-1 group flex flex-col"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                <service.icon className="text-primary-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-3">{service.title}</h3>
              <p className="text-secondary-600 leading-relaxed mb-6 flex-grow text-sm md:text-base">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-primary-600 font-bold group-hover:text-primary-700 text-sm mt-auto">
                Saiba Mais <ArrowRight size={16} />
              </a>
            </div>
          ))}

          {/* Contact Card for other services */}
          <div className="bg-primary-600 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-center text-white">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
               <HelpCircle className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Não Encontrou o que Procura?</h3>
            <p className="text-primary-100 leading-relaxed mb-6 text-sm md:text-base">
              Entre em contato e descubra como podemos ajudá-lo com um plano personalizado.
            </p>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-bold hover:text-primary-100 text-sm mt-auto"
            >
              Falar Conosco <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;