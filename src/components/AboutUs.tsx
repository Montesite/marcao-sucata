
import React from 'react';
import { Check, Users, Award, Truck } from 'lucide-react';

const AboutUs = () => {
  return <>
      {/* História da Empresa */}
      <section id="sobre" className="py-8 sm:py-12 lg:py-16 xl:py-20 bg-white">
        <div className="container-custom px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-4 sm:mb-6">Nossa História</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
              Uma trajetória de dedicação, crescimento e tradição familiar
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left Column - Content */}
            <div className="lg:w-1/2 text-center lg:text-left w-full">
              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">2001 - O Início</h3>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Tudo começou na varanda da casa do Sr. Marcos José da Silva, conhecido carinhosamente 
                    como "Marcão". Com determinação e visão empreendedora, iniciou o negócio de sucata 
                    como uma oportunidade de crescimento familiar.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">2006 - A Expansão</h3>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em junho de 2006, Marcão tomou a decisão de alugar um barracão para poder 
                    legalizar a empresa e expandir as operações. Este foi um marco importante 
                    que permitiu o crescimento estruturado do negócio.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">2011 - Sociedade Familiar</h3>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Marcos Eduardo da Silva, carinhosamente chamado de "Du", filho do Sr. Marcão, 
                    tornou-se sócio da empresa. Juntos, pai e filho trabalharam lado a lado por 13 anos, 
                    consolidando a tradição familiar no negócio.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">2019 - Nova Geração</h3>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    O Sr. Marcão decidiu se aposentar, passando o controle total da empresa para 
                    seu filho Marcos Eduardo. Uma transição natural que mantém vivos os valores 
                    e a dedicação que sempre caracterizaram a Marcão Sucatas.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Column - Image with improved responsiveness */}
            <div className="lg:w-1/2 w-full">
              <div className="relative max-w-sm xs:max-w-md sm:max-w-lg mx-auto lg:max-w-none">
                <div className="bg-yellow-500/20 w-full h-full absolute -left-2 xs:-left-3 sm:-left-6 -top-2 xs:-top-3 sm:-top-6 rounded-lg"></div>
                <picture>
                  <source 
                    media="(max-width: 480px)" 
                    srcSet="https://zipline.zipticket.com.br/submod/download.php?disposition=inline&chave=00.262473.17d0.3e1b.627&nome=744947194872911.jpeg" 
                  />
                  <img 
                    alt="Família trabalhando no negócio de sucata" 
                    className="relative z-10 rounded-lg shadow-lg w-full object-cover h-48 xs:h-56 sm:h-64 md:h-72 lg:h-80 xl:h-96" 
                    src="https://zipline.zipticket.com.br/submod/download.php?disposition=inline&chave=00.262473.17d0.3e1b.627&nome=744947194872911.jpeg"
                    loading="lazy"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Nossos Valores */}
      <section className="py-8 sm:py-12 lg:py-16 xl:py-20 bg-gray-50">
        <div className="container-custom px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-4 sm:mb-6">Nossos Valores</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
              Os princípios que nos guiam desde o primeiro dia
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="text-center bg-white p-4 sm:p-6 rounded-lg hover:shadow-lg transition-all">
              <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">Tradição Familiar</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Mantemos os valores familiares que construíram nossa empresa, 
                baseados em confiança e relacionamento próximo com nossos clientes.
              </p>
            </div>
            
            <div className="text-center bg-white p-4 sm:p-6 rounded-lg hover:shadow-lg transition-all">
              <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">Honestidade</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Praticamos preços justos e transparentes, construindo relacionamentos 
                duradouros baseados na confiança mútua.
              </p>
            </div>
            
            <div className="text-center bg-white p-4 sm:p-6 rounded-lg hover:shadow-lg transition-all sm:col-span-2 lg:col-span-1">
              <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-black mb-2 sm:mb-3">Compromisso</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Garantimos qualidade no atendimento e pontualidade nas coletas, 
                sempre priorizando a satisfação do cliente.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>;
};

export default AboutUs;
