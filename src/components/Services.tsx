
import React from 'react';
import { Truck, Scale, Recycle, Phone } from 'lucide-react';

const Services = () => {
  return (
    <section id="servicos" className="py-8 sm:py-12 lg:py-16 xl:py-20 bg-white">
      <div className="container-custom px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-4 sm:mb-6">Nossos Serviços</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
            Especializados na compra e venda de materiais metálicos com os melhores preços da região
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-gray-50 p-4 sm:p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-black mb-2 sm:mb-3">Pesagem Precisa</h3>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              Utilizamos balanças calibradas para garantir pesagem justa e precisa de todos os materiais.
            </p>
          </div>
          
          <div className="bg-gray-50 p-4 sm:p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-black mb-2 sm:mb-3">Coleta no Local</h3>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              Fazemos a coleta de grandes volumes diretamente em sua residência ou empresa.
            </p>
          </div>
          
          <div className="bg-gray-50 p-4 sm:p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Recycle className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-black mb-2 sm:mb-3">Reciclagem</h3>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              Contribuímos para o meio ambiente através da reciclagem responsável de materiais metálicos.
            </p>
          </div>
          
          <div className="bg-gray-50 p-4 sm:p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-black mb-2 sm:mb-3">Atendimento</h3>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              Atendimento personalizado e orçamentos rápidos via WhatsApp ou telefone.
            </p>
          </div>
        </div>
        
        {/* Materiais que Compramos */}
        <div className="bg-yellow-50 p-4 sm:p-6 lg:p-8 rounded-lg">
          <h3 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-black text-center mb-6 sm:mb-8">Materiais que Compramos</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white p-3 sm:p-4 lg:p-5 rounded-lg shadow-sm">
              <h4 className="font-bold text-black mb-2 text-sm sm:text-base lg:text-lg">Ferro e Aço</h4>
              <ul className="text-gray-700 text-xs sm:text-sm space-y-1">
                <li>• Ferro velho</li>
                <li>• Aço inoxidável</li>
                <li>• Chapas de ferro</li>
                <li>• Estruturas metálicas</li>
              </ul>
            </div>
            
            <div className="bg-white p-3 sm:p-4 lg:p-5 rounded-lg shadow-sm">
              <h4 className="font-bold text-black mb-2 text-sm sm:text-base lg:text-lg">Alumínio</h4>
              <ul className="text-gray-700 text-xs sm:text-sm space-y-1">
                <li>• Perfis de alumínio</li>
                <li>• Panelas e utensílios</li>
                <li>• Esquadrias</li>
                <li>• Latas de alumínio</li>
              </ul>
            </div>
            
            <div className="bg-white p-3 sm:p-4 lg:p-5 rounded-lg shadow-sm sm:col-span-2 lg:col-span-1">
              <h4 className="font-bold text-black mb-2 text-sm sm:text-base lg:text-lg">Cobre e Outros</h4>
              <ul className="text-gray-700 text-xs sm:text-sm space-y-1">
                <li>• Fios de cobre</li>
                <li>• Tubulações</li>
                <li>• Bronze e latão</li>
                <li>• Baterias</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
