import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, handleWhatsAppClick, ServiceType } from '../lib/conversions';

const services: {
  emoji: string;
  title: string;
  href?: string;
  serviceKey: ServiceType;
  description: string;
  features: string[];
  highlight: boolean;
}[] = [
  {
    emoji: '🧺',
    title: 'Máquina de Lavar',
    href: '/maquina-de-lavar',
    serviceKey: 'maquinaDeLavar',
    description: 'Conserto especializado de máquinas de lavar roupas das marcas Samsung, LG, Electrolux, Brastemp e Midea em Campina Grande.',
    features: ['Não centrifuga ou não drena', 'Vazamento e barulho', 'Placa eletrônica e bomba', 'Garantia de 90 dias'],
    highlight: true,
  },
  {
    emoji: '🌀',
    title: 'Lava e Seca',
    href: '/lava-e-seca',
    serviceKey: 'lavaESeca',
    description: 'Diagnóstico e reparo completo de Lava e Seca Samsung, LG, Electrolux, Brastemp e Midea direto no seu endereço.',
    features: ['Falha na secagem', 'Códigos de erro no painel', 'Rolamentos e amortecedores', 'Peças originais'],
    highlight: false,
  },
  {
    emoji: '✨',
    title: 'Instalação de Coifa',
    href: '/instalacao-de-coifa',
    serviceKey: 'instalacaoCoifa',
    description: 'Instalação residencial de coifa de ilha e coifa de parede em cozinhas planejadas, com suporte para teto de gesso e duto.',
    features: ['Coifa de ilha e parede', 'Fixação em teto de gesso', 'Duto e acabamento limpo', 'Testes de exaustão'],
    highlight: false,
  },
  {
    emoji: '🔧',
    title: 'Conserto de Coifa',
    href: '/conserto-de-coifa',
    serviceKey: 'consertoCoifa',
    description: 'Manutenção técnica para coifa residencial que não puxa fumaça, faz barulho, queimou motor ou precisa de limpeza do filtro.',
    features: ['Não puxa fumaça', 'Motor e barulho excessivo', 'Iluminação e placa', 'Limpeza do filtro'],
    highlight: false,
  },
  {
    emoji: '🏭',
    title: 'Coifas e Exaustão Comercial',
    href: '/coifas-comerciais',
    serviceKey: 'coifasComerciais',
    description: 'Manutenção, instalação e limpeza de exaustores e dutos industriais para restaurantes, lanchonetes, padarias e hotéis.',
    features: ['Restaurantes e padarias', 'Lanchonetes e hotéis', 'Exaustor e duto industrial', 'Limpeza e manutenção'],
    highlight: false,
  },
  {
    emoji: '🍽️',
    title: 'Demais serviços',
    href: '/lava-loucas',
    serviceKey: 'home',
    description: 'Também atendemos lava-louças, cooktop, forno e micro-ondas em Campina Grande com peças originais e garantia de 90 dias.',
    features: ['Lava-louças', 'Cooktop a gás e indução', 'Forno de embutir', 'Micro-ondas'],
    highlight: false,
  },
];

const Services = () => {
  return (
    <section id="servicos" className="pt-10 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-4">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Atendimento técnico rápido em Campina Grande para sua casa ou estabelecimento comercial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className={`relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 flex flex-col ${
                service.highlight
                  ? 'bg-gradient-to-br from-[#121212] to-[#1E1E1E] text-white shadow-2xl shadow-neutral-900/20 ring-2 ring-[#FF6D00]/30'
                  : 'bg-[#F8F9FA] hover:bg-white hover:shadow-xl border border-gray-100'
              }`}
            >
              {service.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF6D00] text-white text-xs font-bold px-4 py-1 rounded-full">
                  MAIS PROCURADO
                </div>
              )}

              <div className="text-4xl mb-4">{service.emoji}</div>

              <h3 className={`text-xl font-bold mb-3 ${service.highlight ? 'text-white' : 'text-[#121212]'}`}>
                {service.title}
              </h3>

              <p className={`text-sm mb-5 leading-relaxed ${service.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                {service.description}
              </p>

              <ul className="space-y-2 mb-6 flex-grow">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-center gap-2 text-sm ${service.highlight ? 'text-gray-300' : 'text-gray-600'}`}
                  >
                    <span className="text-[#25D366] text-base">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-2.5 mt-auto">
                {service.href && (
                  <a
                    href={service.href}
                    className={`inline-flex items-center justify-center gap-2 w-full font-semibold text-sm py-3 rounded-xl transition-all ${
                      service.highlight
                        ? 'bg-[#FF6D00] hover:bg-[#E65100] text-white'
                        : 'bg-[#121212] hover:bg-[#1E1E1E] text-white'
                    }`}
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight size={16} />
                  </a>
                )}
                <a
                  href={getWhatsAppUrl(service.serviceKey)}
                  onClick={(e) => {
                    e.currentTarget.href = getWhatsAppUrl(service.serviceKey);
                    handleWhatsAppClick(service.serviceKey);
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full font-semibold text-sm py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white transition-all"
                >
                  <MessageCircle size={16} />
                  Agendar no WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
