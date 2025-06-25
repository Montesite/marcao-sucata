
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useIsMobile } from '../hooks/use-mobile';

const Contact = () => {
  const isMobile = useIsMobile();

  return (
    <section id="contato" className="section bg-gray-50">
      <div className="container-custom py-12 sm:py-16 lg:py-20 px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
            Entre em contato conosco
          </h2>
          <p className="text-base sm:text-lg text-gray-700">
            Estamos prontos para atender você e oferecer os melhores preços da região
          </p>
        </div>
        
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-12">
          {/* WhatsApp Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in">
            <div className="bg-green-500 p-4 sm:p-6 flex items-center justify-center">
              <img src="/lovable-uploads/1fa16bc1-908d-4a63-9c7f-88a25f117f80.png" alt="WhatsApp" className="w-12 h-12 sm:w-16 sm:h-16" />
            </div>
            <div className="p-4 sm:p-6 text-center">
              <h3 className="text-base sm:text-lg font-semibold text-black mb-2">WhatsApp</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">Atendimento rápido e prático</p>
              <a href="https://wa.me/5514997523632" target="_blank" rel="noopener noreferrer" className="bg-black hover:bg-gray-800 text-yellow-500 px-4 sm:px-6 py-2 rounded-md inline-flex items-center justify-center gap-2 transition-all font-medium text-sm sm:text-base w-full sm:w-auto">
                <span>Enviar mensagem</span>
              </a>
            </div>
          </div>
          
          {/* Phone Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in" style={{
            animationDelay: '0.1s'
          }}>
            <div className="bg-yellow-500 p-4 sm:p-6 flex items-center justify-center">
              <Phone className="w-12 h-12 sm:w-16 sm:h-16 text-black" />
            </div>
            <div className="p-4 sm:p-6 text-center">
              <h3 className="text-base sm:text-lg font-semibold text-black mb-2">Telefone</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">Fale diretamente conosco</p>
              <a href="tel:+5514997523632" className="bg-black hover:bg-gray-800 text-yellow-500 px-4 sm:px-6 py-2 rounded-md inline-flex items-center justify-center gap-2 transition-all font-medium text-sm sm:text-base w-full sm:w-auto">
                <span>(14) 99752-3632</span>
              </a>
            </div>
          </div>
          
          {/* Email Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in sm:col-span-2 lg:col-span-1" style={{
            animationDelay: '0.2s'
          }}>
            <div className="bg-black p-4 sm:p-6 flex items-center justify-center">
              <Mail className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500" />
            </div>
            <div className="p-4 sm:p-6 text-center">
              <h3 className="text-base sm:text-lg font-semibold text-black mb-2">E-mail</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">Envie sua mensagem</p>
              <a href="mailto:sucatamarcao8@gmail.com" className="bg-black hover:bg-gray-800 text-yellow-500 px-4 sm:px-6 py-2 rounded-md inline-flex items-center justify-center gap-2 transition-all font-medium text-xs sm:text-sm w-full sm:w-auto break-all sm:break-normal">
                <span className="truncate sm:whitespace-normal">sucatamarcao8@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Address and Map */}
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Address */}
            <div>
              <div className="flex items-start mb-4 sm:mb-6">
                <div className="bg-gray-100 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                  <MapPin className="text-black" size={20} />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-black mb-2">Localização</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    Rua Fernando Ferreira de Souza, 10<br />
                    JD Santa Maria<br />
                    Lins - SP
                  </p>
                </div>
              </div>
              
              {/* Working Hours */}
              <div className="mt-6">
                <h4 className="text-base sm:text-lg font-semibold text-black mb-4">Horário de Funcionamento</h4>
                
                <div className="space-y-3 sm:space-y-2">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-700">Segunda - Sexta:</span>
                    <span className="font-medium text-black text-sm sm:text-base">08:00 - 17:00</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-700">Sábado:</span>
                    <span className="font-medium text-black text-sm sm:text-base">08:00 - 12:00</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-700">Domingo:</span>
                    <span className="font-medium text-black text-sm sm:text-base">Fechado</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Google Maps Embed */}
            <div className="w-full h-64 sm:h-80 rounded-lg overflow-hidden">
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
