import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white border-b border-gray-100 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              O que nossos alunos dizem
            </h2>
            <p className="text-secondary-600 text-lg">
              Histórias reais de quem transformou sua qualidade de vida conosco.
            </p>
          </div>
          <div className="bg-green-50 px-6 py-3 rounded-lg flex items-center gap-3">
            <div className="flex -space-x-1">
               <span className="text-2xl font-bold text-secondary-900">5.0</span>
            </div>
            <div className="flex flex-col">
              <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={14} />)}
              </div>
              <span className="text-xs text-secondary-600 font-medium">Nota máxima no Google</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-secondary-50 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 text-primary-200" size={40} />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={18} />
                ))}
              </div>
              <p className="text-secondary-700 mb-6 italic min-h-[80px]">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-secondary-900 text-sm">{testimonial.name}</h4>
                  <span className="text-xs text-secondary-500">Aluno Verificado</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;