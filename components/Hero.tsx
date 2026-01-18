import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { CONTACT_INFO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center pt-28 pb-12 px-4 relative z-0">
      
      <div className="space-y-4 max-w-4xl animate-fade-in-up flex flex-col items-center">
        
        {/* Logo da Empresa - Tamanho aumentado e margem negativa para aproximar do texto */}
        <img 
          src="https://i.imgur.com/fHThGzc.png" 
          alt="Ultra + Farmácia Logo" 
          className="w-full max-w-[500px] md:max-w-[750px] -mb-6 md:-mb-10 drop-shadow-2xl"
        />

        <h1 className="text-4xl md:text-6xl font-black text-white italic drop-shadow-md leading-none z-10 relative">
          Sua farmácia <br />
          <span className="text-yellow-300">24 Horas</span> em Marabá!
        </h1>

        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-xl mt-8 mb-8 w-full max-w-2xl">
            <p className="text-white text-lg font-semibold mb-2">Peça agora pelo telefone:</p>
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-yellow-300">
                <Phone className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 fill-current shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-2xl sm:text-4xl md:text-6xl font-black tracking-wider hover:text-white transition-colors whitespace-nowrap">
                    {CONTACT_INFO.phone}
                </a>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
            <a 
                href={CONTACT_INFO.whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
            >
                <Button variant="whatsapp" fullWidth className="text-xl">
                    <MessageCircle className="w-6 h-6" />
                    Chamar no WhatsApp
                </Button>
            </a>
        </div>

        <div className="pt-8">
            <p className="text-2xl font-bold text-white mb-2">Em breve em todo Brasil!</p>
            <p className="text-white/80 text-sm">Expandindo para levar saúde a todos os cantos do país.</p>
        </div>

      </div>
    </div>
  );
};