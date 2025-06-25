
import React from 'react';
import { useIsMobile } from '../hooks/use-mobile';

const Hero = () => {
  const isMobile = useIsMobile();

  return (
    <section className="relative h-screen min-h-[500px] sm:min-h-[600px] flex items-center pt-16 sm:pt-24" id="inicio">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=2069&auto=format&fit=crop" 
          alt="Depósito de sucata com materiais metálicos organizados" 
          className="w-full h-full object-cover object-center" 
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-4xl py-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white text-shadow-header mb-6 sm:mb-8 animate-fade-in leading-tight">
            Marcão Sucatas
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-yellow-400 mb-6 sm:mb-8 animate-fade-in font-medium" style={{
            animationDelay: '0.1s'
          }}>
            Tradição familiar desde 2001 em compra e venda de sucata
          </p>
          
          <p className="text-base sm:text-lg text-white mb-8 sm:mb-10 animate-fade-in max-w-2xl leading-relaxed" style={{
            animationDelay: '0.2s'
          }}>
            Uma empresa que nasceu na varanda de casa e cresceu com dedicação, honestidade 
            e compromisso com nossos clientes. Especialistas em materiais metálicos.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in" style={{
            animationDelay: '0.3s'
          }}>
            <a 
              href="#sobre" 
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 sm:px-8 py-3 rounded font-medium text-base sm:text-lg transition-all text-center"
            >
              NOSSA HISTÓRIA
            </a>
            
            <a 
              href="#contato" 
              className="bg-transparent border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-6 sm:px-8 py-3 rounded font-medium text-base sm:text-lg transition-all text-center"
            >
              FALE CONOSCO
            </a>
          </div>

          {/* Service Highlights */}
          <div className="mt-16 sm:mt-20 md:mt-24 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 animate-fade-in" style={{
            animationDelay: '0.4s'
          }}>
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 rounded-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mr-3 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold">Fe</span>
              </div>
              <span className="text-white font-medium text-sm sm:text-base">Ferro e Aço</span>
            </div>
            
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 rounded-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mr-3 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold">Al</span>
              </div>
              <span className="text-white font-medium text-sm sm:text-base">Alumínio</span>
            </div>
            
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 rounded-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mr-3 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold">Cu</span>
              </div>
              <span className="text-white font-medium text-sm sm:text-base">Cobre e Outros</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
