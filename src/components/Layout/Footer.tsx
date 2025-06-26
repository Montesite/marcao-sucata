
import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="animate-fade-in">
            <div className="bg-yellow-500 text-black px-3 py-2 rounded-lg font-bold text-lg inline-block mb-4">
              MARCÃO SUCATAS
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Tradição familiar desde 2001 na compra e venda de materiais metálicos. 
              Honestidade, qualidade e os melhores preços da região.
            </p>
            <p className="text-yellow-500 font-medium">
              "Uma empresa que cresceu com você"
            </p>
          </div>
          
          {/* Contact Information */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-xl font-semibold mb-6 text-yellow-500">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="mr-3 mt-1 flex-shrink-0 text-yellow-500" size={18} />
                <div>
                  <span>(14) 3523-4396 (Fixo)</span><br />
                  <span>(14) 99752-3632 (WhatsApp)</span><br />
                  <span>(14) 99799-3632</span><br />
                  <span>(14) 99763-2442</span>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="mr-3 mt-1 flex-shrink-0 text-yellow-500" size={18} />
                <span>sucatamarcao8@gmail.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-3 mt-1 flex-shrink-0 text-yellow-500" size={18} />
                <span>Rua Fernando Ferreira de Souza, 10<br />JD Santa Maria, Lins - SP</span>
              </li>
            </ul>
          </div>
          
          {/* Working Hours */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-xl font-semibold mb-6 text-yellow-500">Horário de Funcionamento</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Clock className="mr-3 text-yellow-500" size={18} />
                <div>
                  <p className="font-medium">Segunda - Sexta</p>
                  <p className="text-gray-300">08:00 - 18:00</p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="mr-3 text-yellow-500" size={18} />
                <div>
                  <p className="font-medium">Sábado</p>
                  <p className="text-gray-300">08:00 - 12:00</p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="mr-3 text-yellow-500" size={18} />
                <div>
                  <p className="font-medium">Domingo</p>
                  <p className="text-gray-300">Fechado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-white/70">
          <p>© {new Date().getFullYear()} Marcão Sucatas. Todos os direitos reservados.</p>
          <p className="mt-2">Desenvolvido com dedicação para servir melhor você.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
