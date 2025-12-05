import React, { useState } from 'react';
import { Send, Phone, MessageSquare } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to WhatsApp with pre-filled message
    const text = `Olá, meu nome é ${formData.name}. ${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-emerald-50">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-600 font-bold tracking-wider text-sm uppercase">Comece Hoje</span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mt-2 mb-4">Pronto para Transformar sua Saúde?</h2>
          <p className="text-secondary-600 text-lg">
            Agende sua aula experimental gratuita e descubra como o pilates pode melhorar sua qualidade de vida.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20 relative">
           {/* Connecting Line (Desktop) */}
           <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-primary-200 z-0"></div>

           <div className="text-center relative z-10">
             <div className="w-16 h-16 bg-white border-2 border-primary-200 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-sm">1</div>
             <h3 className="text-xl font-bold text-secondary-900 mb-2">Entre em Contato</h3>
             <p className="text-secondary-600 px-4">Fale conosco por WhatsApp ou preencha o formulário.</p>
           </div>
           
           <div className="text-center relative z-10">
             <div className="w-16 h-16 bg-white border-2 border-primary-200 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-sm">2</div>
             <h3 className="text-xl font-bold text-secondary-900 mb-2">Agende sua Aula</h3>
             <p className="text-secondary-600 px-4">Escolha o melhor horário para você.</p>
           </div>
           
           <div className="text-center relative z-10">
             <div className="w-16 h-16 bg-primary-500 border-2 border-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg transform scale-110">3</div>
             <h3 className="text-xl font-bold text-secondary-900 mb-2">Comece a Evoluir</h3>
             <p className="text-secondary-600 px-4">Experimente nosso método personalizado.</p>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-secondary-900 mb-6">Envie uma mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">Nome Completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-1">Telefone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="(00) 00000"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="Conte-nos sobre suas necessidades e objetivos..."
                ></textarea>
              </div>
              <p className="text-xs text-gray-500 text-center">Suas informações estão seguras conosco</p>
              <button
                type="submit"
                className="w-full bg-secondary-900 text-white font-bold py-4 rounded-lg hover:bg-secondary-800 transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl"
              >
                Enviar Mensagem
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Contact Methods */}
          <div className="flex flex-col justify-center space-y-8">
             <div className="bg-primary-600 text-white p-10 rounded-3xl shadow-lg text-center h-full flex flex-col justify-center items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-tr-full"></div>
                
                <MessageSquare size={48} className="mb-6 text-primary-200 relative z-10" />
                <h3 className="text-2xl font-bold mb-4 relative z-10">Ou fale conosco diretamente pelo WhatsApp</h3>
                <p className="mb-8 text-primary-100 text-lg relative z-10">Tire suas dúvidas ou agende sua aula de forma rápida e prática.</p>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-primary-700 font-bold py-4 px-8 rounded-full shadow hover:bg-gray-100 transition-colors transform hover:-translate-y-1 relative z-10"
                >
                  <Phone size={20} />
                  Chamar no WhatsApp
                </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;