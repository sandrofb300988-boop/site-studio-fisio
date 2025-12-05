import React from 'react';
import { MapPin, Clock, ExternalLink } from 'lucide-react';
import { GOOGLE_MAPS_URL, ADDRESS } from '../constants';

const LocationAndHours: React.FC = () => {
  return (
    <section className="py-20 bg-secondary-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Location Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6">Visite Nosso Estúdio em Gravataí</h2>
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-primary-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Endereço</h3>
                  <p className="text-gray-300 leading-relaxed text-lg max-w-xs">{ADDRESS}</p>
                </div>
              </div>
              
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-semibold transition-colors border-b border-primary-400/30 pb-1"
              >
                Abrir no Google Maps <ExternalLink size={16} />
              </a>
            </div>

            <div className="h-64 md:h-80 w-full rounded-xl overflow-hidden shadow-2xl border border-gray-700">
               <iframe 
                src={GOOGLE_MAPS_URL} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Localização"
              ></iframe>
            </div>
          </div>

          {/* Hours Info */}
          <div className="bg-secondary-800 p-8 md:p-10 rounded-2xl border border-gray-700">
            <div className="flex items-center gap-3 mb-8">
              <Clock className="text-primary-400" size={28} />
              <h3 className="text-2xl font-bold">Horário de Funcionamento</h3>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-700 pb-4">
                <span className="text-gray-300">Segunda-feira</span>
                <span className="font-medium text-lg">14:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 pb-4">
                <span className="text-gray-300">Terça a Sexta</span>
                <div className="text-right">
                  <span className="font-medium block text-lg">08:00 - 20:00</span>
                  <span className="text-xs text-primary-400">Horário de pico às sextas</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-400">Sábado e Domingo</span>
                <span className="text-red-400 text-sm font-medium px-3 py-1 bg-red-400/10 rounded-full">Fechado</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-primary-900/30 rounded-lg border border-primary-900/50">
               <p className="text-center text-primary-200 text-sm">
                 * Atendimentos com hora marcada. Agende sua sessão previamente.
               </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationAndHours;