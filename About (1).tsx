import React from 'react';
import { UserCheck, ShieldCheck, TrendingUp, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="text-primary-600 font-bold tracking-wider text-sm uppercase block mb-2">Sobre Nós</span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
              Atendimento Humanizado e <br/><span className="text-primary-600">Resultados Reais</span>
            </h2>
            <p className="text-secondary-600 text-lg mb-8 leading-relaxed">
              Somos um estúdio com nota 5,0 no Google, reconhecido pelo atendimento humanizado e profissional. Nossa equipe é formada por profissionais qualificados e experientes, dedicados a promover saúde, mobilidade, força e qualidade de vida.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-3">
                  <Heart size={20} />
                </div>
                <h4 className="font-bold text-secondary-900 mb-1">Atendimento Individualizado</h4>
                <p className="text-sm text-secondary-600">Foco nas suas necessidades específicas</p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-3">
                  <UserCheck size={20} />
                </div>
                <h4 className="font-bold text-secondary-900 mb-1">Profissionais Qualificados</h4>
                <p className="text-sm text-secondary-600">Equipe experiente e certificada</p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-3">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-bold text-secondary-900 mb-1">Ambiente Acolhedor</h4>
                <p className="text-sm text-secondary-600">Espaço seguro, limpo e confortável</p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-3">
                  <TrendingUp size={20} />
                </div>
                <h4 className="font-bold text-secondary-900 mb-1">Evolução Comprovada</h4>
                <p className="text-sm text-secondary-600">Resultados reais e mensuráveis</p>
              </div>
            </div>

            <div className="mt-10">
              <a href="#contact" className="text-primary-600 font-bold hover:text-primary-700 inline-flex items-center gap-2 border-b-2 border-primary-200 hover:border-primary-600 pb-1 transition-all">
                Conheça Nossa História
              </a>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative order-1 lg:order-2">
            <div className="rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://i.ibb.co/nNFJy11h/Save-Gram-App-475269984-18480508456050609-3855412713138429624-n-1080.jpg" 
                alt="Mulheres em aula de pilates clássico" 
                className="w-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/40 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute bottom-8 -left-6 md:-left-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px] md:max-w-xs animate-fade-in-up">
               <div className="flex items-baseline gap-1 mb-1">
                 <p className="text-4xl font-bold text-primary-600">100%</p>
               </div>
               <p className="text-sm font-medium text-secondary-800 leading-tight">Satisfação dos Clientes</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;