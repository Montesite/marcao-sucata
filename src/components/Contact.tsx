
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useIsMobile } from '../hooks/use-mobile';

const Contact = () => {
  const isMobile = useIsMobile();

  const phoneNumbers = [
    { number: '(14) 3523-4396', href: 'tel:+551435234396', label: 'Fixo' },
    { number: '(14) 99752-3632', href: 'tel:+5514997523632', label: 'WhatsApp' },
    { number: '(14) 99799-3632', href: 'tel:+5514997993632', label: 'Celular' },
    { number: '(14) 99763-2442', href: 'tel:+5514997632442', label: 'Celular' }
  ];

  return (
    <section id="contato" className="section bg-gray-50">
      <div className="container-custom py-8 sm:py-12 lg:py-16 xl:py-20 px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-12">
          <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-3 sm:mb-4 lg:mb-6">
            Entre em contato conosco
          </h2>
          <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-gray-700">
            Estamos prontos para atender você e oferecer os melhores preços da região
          </p>
        </div>
        
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 max-w-6xl mx-auto mb-8 sm:mb-12">
          {/* WhatsApp Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in hover:shadow-md transition-all">
            <div className="bg-green-500 p-3 sm:p-4 lg:p-6 flex items-center justify-center">
              <picture>
                <img 
                  src="/lovable-uploads/1fa16bc1-908d-4a63-9c7f-88a25f117f80.png" 
                  alt="WhatsApp" 
                  className="w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16"
                  loading="lazy"
                />
              </picture>
            </div>
            <div className="p-3 sm:p-4 lg:p-6 text-center">
              <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-black mb-2">WhatsApp</h3>
              <p className="text-xs xs:text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">Atendimento rápido e prático</p>
              <a href="https://wa.me/5514997523632" target="_blank" rel="noopener noreferrer" className="bg-black hover:bg-gray-800 text-yellow-500 px-3 xs:px-4 sm:px-6 py-2 sm:py-3 rounded-md inline-flex items-center justify-center gap-2 transition-all font-medium text-xs xs:text-sm sm:text-base w-full min-h-[40px] sm:min-h-[44px]">
                <span>Enviar mensagem</span>
              </a>
            </div>
          </div>
          
          {/* Phone Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in hover:shadow-md transition-all" style={{
            animationDelay: '0.1s'
          }}>
            <div className="bg-yellow-500 p-3 sm:p-4 lg:p-6 flex items-center justify-center">
              <Phone className="w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 text-black" />
            </div>
            <div className="p-3 sm:p-4 lg:p-6 text-center">
              <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-black mb-2">Telefones</h3>
              <p className="text-xs xs:text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">Fale diretamente conosco</p>
              <div className="space-y-2">
                {phoneNumbers.map((phone, index) => (
                  <a 
                    key={index}
                    href={phone.href} 
                    className="bg-black hover:bg-gray-800 text-yellow-500 px-2 sm:px-3 py-2 rounded-md inline-flex items-center justify-center gap-1 transition-all font-medium text-xs sm:text-sm w-full min-h-[36px]"
                  >
                    <span>{phone.number}</span>
                    <span className="text-yellow-400 text-xs">({phone.label})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Email Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in hover:shadow-md transition-all sm:col-span-2 lg:col-span-1" style={{
            animationDelay: '0.2s'
          }}>
            <div className="bg-black p-3 sm:p-4 lg:p-6 flex items-center justify-center">
              <Mail className="w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 text-yellow-500" />
            </div>
            <div className="p-3 sm:p-4 lg:p-6 text-center">
              <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-black mb-2">E-mail</h3>
              <p className="text-xs xs:text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">Envie sua mensagem</p>
              <a href="mailto:sucatamarcao8@gmail.com" className="bg-black hover:bg-gray-800 text-yellow-500 px-2 xs:px-3 sm:px-4 py-2 sm:py-3 rounded-md inline-flex items-center justify-center gap-1 sm:gap-2 transition-all font-medium text-xs sm:text-sm w-full min-h-[40px] sm:min-h-[44px]">
                <span className="truncate">sucatamarcao8@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Address and Map */}
        <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 lg:p-6 xl:p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {/* Address */}
            <div>
              <div className="flex items-start mb-4 sm:mb-6">
                <div className="bg-gray-100 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                  <MapPin className="text-black w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="text-sm xs:text-base sm:text-lg font-semibold text-black mb-2">Localização</h4>
                  <p className="text-xs xs:text-sm sm:text-base text-gray-700 leading-relaxed">
                    Rua Fernando Ferreira de Souza, 10<br />
                    JD Santa Maria<br />
                    Lins - SP
                  </p>
                </div>
              </div>
              
              {/* Working Hours */}
              <div className="mt-4 sm:mt-6">
                <h4 className="text-sm xs:text-base sm:text-lg font-semibold text-black mb-3 sm:mb-4">Horário de Funcionamento</h4>
                
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex flex-col xs:flex-row xs:justify-between gap-1 xs:gap-0">
                    <span className="text-xs xs:text-sm sm:text-base text-gray-700">Segunda - Sexta:</span>
                    <span className="font-medium text-black text-xs xs:text-sm sm:text-base">08:00 - 17:00</span>
                  </div>
                  <div className="flex flex-col xs:flex-row xs:justify-between gap-1 xs:gap-0">
                    <span className="text-xs xs:text-sm sm:text-base text-gray-700">Sábado:</span>
                    <span className="font-medium text-black text-xs xs:text-sm sm:text-base">08:00 - 12:00</span>
                  </div>
                  <div className="flex flex-col xs:flex-row xs:justify-between gap-1 xs:gap-0">
                    <span className="text-xs xs:text-sm sm:text-base text-gray-700">Domingo:</span>
                    <span className="font-medium text-black text-xs xs:text-sm sm:text-base">Fechado</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Google Maps Embed */}
            <div className="w-full h-48 xs:h-56 sm:h-64 lg:h-80 rounded-lg overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.8!2d-49.7463!3d-21.6702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQwJzEyLjciUyA0OcKwNDQnNDYuNyJX!5e0!3m2!1spt-BR!2sbr!4v1635000000000!5m2!1spt-BR!2sbr&q=Rua+Fernando+Ferreira+de+Souza+10+Lins+SP" 
                width="100%" 
                height="100%" 
                style={{
                  border: 0
                }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
                title="Localização da Marcão Sucatas"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
