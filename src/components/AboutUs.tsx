
import React from 'react';
import { Check, Users, Award, Truck } from 'lucide-react';

const AboutUs = () => {
  return (
    <>
      {/* História da Empresa */}
      <section id="sobre" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container-custom px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-6">Nossa História</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Uma trajetória de dedicação, crescimento e tradição familiar
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 items-center">
            {/* Left Column - Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="space-y-6 mb-8">
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-xl font-semibold text-black mb-3">2001 - O Início</h3>
                  <p className="text-gray-800 leading-relaxed">
                    Tudo começou na varanda da casa do Sr. Marcos José da Silva, conhecido carinhosamente 
                    como "Marcão". Com determinação e visão empreendedora, iniciou o negócio de sucata 
                    como uma oportunidade de crescimento familiar.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-xl font-semibold text-black mb-3">2006 - A Expansão</h3>
                  <p className="text-gray-800 leading-relaxed">
                    Em junho de 2006, Marcão tomou a decisão de alugar um barracão para poder 
                    legalizar a empresa e expandir as operações. Este foi um marco importante 
                    que permitiu o crescimento estruturado do negócio.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-xl font-semibold text-black mb-3">2011 - Sociedade Familiar</h3>
                  <p className="text-gray-800 leading-relaxed">
                    Marcos Eduardo da Silva, carinhosamente chamado de "Du", filho do Sr. Marcão, 
                    tornou-se sócio da empresa. Juntos, pai e filho trabalharam lado a lado por 13 anos, 
                    consolidando a tradição familiar no negócio.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-xl font-semibold text-black mb-3">2019 - Nova Geração</h3>
                  <p className="text-gray-800 leading-relaxed">
                    O Sr. Marcão decidiu se aposentar, passando o controle total da empresa para 
                    seu filho Marcos Eduardo. Uma transição natural que mantém vivos os valores 
                    e a dedicação que sempre caracterizaram a Marcão Sucatas.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Column - Image */}
            <div className="lg:w-1/2 w-full">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div className="bg-yellow-500/20 w-full h-full absolute -left-3 sm:-left-6 -top-3 sm:-top-6 rounded-lg"></div>
                <img 
                  alt="Família trabalhando no negócio de sucata" 
                  className="relative z-10 rounded-lg shadow-lg w-full object-cover h-64 sm:h-80 lg:h-96" 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1926&auto=format&fit=crop" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Nossos Valores */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container-custom px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-6">Nossos Valores</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Os princípios que nos guiam desde o primeiro dia
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Tradição Familiar</h3>
              <p className="text-gray-700 leading-relaxed">
                Mantemos os valores familiares que construíram nossa empresa, 
                baseados em confiança e relacionamento próximo com nossos clientes.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Honestidade</h3>
              <p className="text-gray-700 leading-relaxed">
                Praticamos preços justos e transparentes, construindo relacionamentos 
                duradouros baseados na confiança mútua.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Compromisso</h3>
              <p className="text-gray-700 leading-relaxed">
                Garantimos qualidade no atendimento e pontualidade nas coletas, 
                sempre priorizando a satisfação do cliente.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
