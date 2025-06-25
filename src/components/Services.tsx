
import React from 'react';
import { Truck, Scale, Recycle, Phone } from 'lucide-react';

const Services = () => {
  return (
    <section id="servicos" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-6">Nossos Serviços</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Especializados na compra e venda de materiais metálicos com os melhores preços da região
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">Pesagem Precisa</h3>
            <p className="text-gray-700 text-sm">
              Utilizamos balanças calibradas para garantir pesagem justa e precisa de todos os materiais.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">Coleta no Local</h3>
            <p className="text-gray-700 text-sm">
              Fazemos a coleta de grandes volumes diretamente em sua residência ou empresa.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Recycle className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">Reciclagem</h3>
            <p className="text-gray-700 text-sm">
              Contribuímos para o meio ambiente através da reciclagem responsável de materiais metálicos.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-all">
            <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">Atendimento</h3>
            <p className="text-gray-700 text-sm">
              Atendimento personalizado e orçamentos rápidos via WhatsApp ou telefone.
            </p>
          </div>
        </div>
        
        {/* Materiais que Compramos */}
        <div className="bg-yellow-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-black text-center mb-8">Materiais que Compramos</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-black mb-2">Ferro e Aço</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Ferro velho</li>
                <li>• Aço inoxidável</li>
                <li>• Chapas de ferro</li>
                <li>• Estruturas metálicas</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-black mb-2">Alumínio</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Perfis de alumínio</li>
                <li>• Panelas e utensílios</li>
                <li>• Esquadrias</li>
                <li>• Latas de alumínio</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-black mb-2">Cobre e Outros</h4>
              <ul className="text-gray-700 text-sm space-y-1">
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
