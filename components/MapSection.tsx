import React from 'react';
import { MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const MapSection: React.FC = () => {
  return (
    <section className="w-full px-4 py-12 max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl p-2 shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
        <div className="bg-red-700 rounded-2xl p-6 md:p-8">
            
            <div className="flex flex-col items-center mb-6 text-center">
                <div className="bg-yellow-400 p-3 rounded-full mb-4 shadow-lg">
                    <MapPin className="text-red-700 w-8 h-8" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Confira nossa localização
                </h2>
                <p className="text-white/80">
                    Veja no mapa abaixo onde estamos localizados em {CONTACT_INFO.locationName}.
                </p>
            </div>

            <div className="w-full h-[400px] rounded-xl overflow-hidden border-4 border-white/20 shadow-inner relative bg-gray-200">
                <iframe 
                    src={CONTACT_INFO.mapEmbedUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização da Farmácia Ultra +"
                    className="absolute inset-0 w-full h-full"
                ></iframe>
            </div>

        </div>
      </div>
    </section>
  );
};