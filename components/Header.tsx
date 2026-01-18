import React from 'react';
import { Pill } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 w-full p-6 z-10">
      <div className="flex items-center gap-2">
        <div className="bg-white p-2 rounded-lg shadow-md">
            <Pill className="text-red-600 w-8 h-8" />
        </div>
        <div className="flex flex-col leading-none">
            <span className="text-white font-black text-2xl tracking-tighter italic">ULTRA <span className="text-yellow-400 text-3xl">+</span></span>
        </div>
      </div>
    </header>
  );
};