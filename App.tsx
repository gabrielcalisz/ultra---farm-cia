import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MapSection } from './components/MapSection';
import { Newsletter } from './components/Newsletter';
import { DeliverySection } from './components/DeliverySection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-red-600 selection:text-white overflow-x-hidden">
      
      {/* Hero Wrapper with Red Background and Curves */}
      <div className="relative bg-[#DC2626] rounded-b-[3rem] shadow-2xl overflow-hidden pb-8 lg:pb-12">
          
          {/* Background Texture/Pattern Overlay (Scoped to Hero) */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px'
            }}
          ></div>
          
          {/* Glow Effect Top Left */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-500 rounded-full blur-[128px] pointer-events-none opacity-50"></div>
          
          {/* Glow Effect Bottom Right */}
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-600 rounded-full blur-[128px] pointer-events-none opacity-20"></div>

          {/* Content */}
          <Header />
          <Hero />
      </div>

      <main className="relative z-10 flex flex-col gap-12 mt-12 mb-12">
        <DeliverySection />
        <MapSection />
        <Newsletter />
      </main>

      <footer className="text-center py-8 text-gray-500 text-sm font-medium border-t border-gray-100 bg-white">
        <p>© {new Date().getFullYear()} Ultra + Farmácia. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;