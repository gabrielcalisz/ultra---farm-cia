import React from 'react';
import { Bell, Users } from 'lucide-react';
import { Button } from './Button';
import { CONTACT_INFO } from '../constants';

export const Newsletter: React.FC = () => {
  return (
    <section className="py-12 px-4 w-full max-w-4xl mx-auto mb-12">
        <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-2xl p-8 border border-red-500/30 shadow-2xl relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2 mb-2">
                        <Bell className="text-yellow-400 w-6 h-6 animate-pulse" />
                        Fique por dentro!
                    </h3>
                    <p className="text-gray-300">
                        Entre no nosso grupo e receba ofertas exclusivas.
                    </p>
                </div>

                <div className="w-full md:w-auto">
                    <a 
                        href={CONTACT_INFO.whatsappGroupLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block w-full"
                    >
                        <Button variant="whatsapp" className="w-full md:w-auto px-8 py-4 text-lg font-bold">
                            <Users className="w-6 h-6" />
                            ENTRAR NO GRUPO DO WHATSAPP
                        </Button>
                    </a>
                </div>

            </div>
        </div>
    </section>
  );
};