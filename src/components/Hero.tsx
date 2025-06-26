
import React from 'react';
import { useIsMobile } from '../hooks/use-mobile';

const Hero = () => {
  const isMobile = useIsMobile();

  return (
    <section className="relative h-screen min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center pt-20 sm:pt-24 md:pt-28 lg:pt-32" id="inicio">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source 
            media="(max-width: 768px)" 
            srcSet="/lovable-uploads/1b2f6e7c-ca52-4429-87b7-1ed727379d2b.png" 
          />
          <source 
            media="(max-width: 1024px)" 
            srcSet="/lovable-uploads/1b2f6e7c-ca52-4429-87b7-1ed727379d2b.png" 
          />
          <img 
            src="/lovable-uploads/1b2f6e7c-ca52-4429-87b7-1ed727379d2b.png" 
            alt="Depósito de sucata com materiais metálicos organizados em prateleiras" 
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        </picture>
        <div className="absolute inset-0 bg-black/60 sm:bg-black/55 md:bg-black/50"></div>
      </div>
      
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-4xl py-0">
          {/* Main heading with improved mobile typography */}
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white text-shadow-header mb-4 sm:mb-6 md:mb-8 animate-fade-in leading-[1.1] sm:leading-tight tracking-tight">
            Marcão Sucatas
          </h1>
          
          {/* Subtitle with better mobile spacing */}
          <p className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl text-yellow-400 mb-4 sm:mb-6 md:mb-8 animate-fade-in font-medium leading-relaxed" style={{
            animationDelay: '0.1s'
          }}>
            Tradição familiar desde 2001 em compra e venda de sucata
          </p>
          
          {/* Description with improved readability */}
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-white mb-6 sm:mb-8 md:mb-10 animate-fade-in max-w-xl lg:max-w-2xl leading-relaxed" style={{
            animationDelay: '0.2s'
          }}>
            Uma empresa que nasceu na varanda de casa e cresceu com dedicação, honestidade 
            e compromisso com nossos clientes. Especialistas em materiais metálicos.
          </p>
          
          {/* Improved button layout for mobile */}
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in max-w-md sm:max-w-none" style={{
            animationDelay: '0.3s'
          }}>
            <a 
              href="#sobre" 
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded font-medium text-sm xs:text-base sm:text-lg transition-all text-center min-h-[48px] flex items-center justify-center"
            >
              NOSSA HISTÓRIA
            </a>
            
            <a 
              href="#contato" 
              className="bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-6 sm:px-8 py-3 sm:py-4 rounded font-medium text-sm xs:text-base sm:text-lg transition-all text-center min-h-[48px] flex items-center justify-center"
            >
              FALE CONOSCO
            </a>
          </div>

          {/* Service Highlights with improved mobile layout */}
          <div className="mt-12 sm:mt-16 md:mt-20 lg:mt-24 xl:mt-32 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 animate-fade-in" style={{
            animationDelay: '0.4s'
          }}>
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 md:p-5 rounded-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mr-3 sm:mr-4 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold text-sm sm:text-base md:text-lg">Fe</span>
              </div>
              <span className="text-white font-medium text-xs xs:text-sm sm:text-base md:text-lg">Ferro e Aço</span>
            </div>
            
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 md:p-5 rounded-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mr-3 sm:mr-4 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold text-sm sm:text-base md:text-lg">Al</span>
              </div>
              <span className="text-white font-medium text-xs xs:text-sm sm:text-base md:text-lg">Alumínio</span>
            </div>
            
            <div className="flex items-center bg-black/30 backdrop-blur-sm hover:bg-black/40 p-3 sm:p-4 md:p-5 rounded-lg transition-all sm:col-span-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mr-3 sm:mr-4 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-500 font-bold text-sm sm:text-base md:text-lg">Cu</span>
              </div>
              <span className="text-white font-medium text-xs xs:text-sm sm:text-base md:text-lg">Cobre e Outros</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
