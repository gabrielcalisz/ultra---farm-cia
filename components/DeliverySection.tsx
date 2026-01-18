import React from 'react';

export const DeliverySection: React.FC = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center pt-8 pb-4 text-center bg-white">
      <h2 className="text-2xl md:text-4xl font-black text-red-600 uppercase mb-8 px-4 tracking-tight leading-tight max-w-4xl">
        Entregamos no conforto <br className="hidden sm:block" />
        <span className="text-gray-900">da sua casa pra já!</span>
      </h2>
      <div className="w-full max-w-3xl mx-auto bg-white">
        <video
          className="w-full h-auto block"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://i.imgur.com/8RtEBtR.mp4" type="video/mp4" />
          Seu navegador não suporta a tag de vídeo.
        </video>
      </div>
    </section>
  );
};