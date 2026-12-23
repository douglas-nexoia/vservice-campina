import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import TrustBadges from '../components/TrustBadges';
import Location from '../components/Location';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { MessageCircle, CheckCircle, ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import {
  getWhatsAppUrl,
  handleWhatsAppClick,
  reportarConversaoTelefone,
  TEL_LINK,
  DISPLAY_PHONE,
} from '../lib/conversions';
import { CAMPINA_NEIGHBORHOODS } from '../data/campina';

const installationServices = [
  {
    emoji: '✨',
    title: 'Coifa de Ilha',
    description: 'Montagem técnica de coifa de ilha suspensa em cozinhas planejadas, com nivelamento preciso, alinhamento sobre o cooktop e acabamento limpo.',
    features: ['Estrutura reforçada no teto', 'Alinhamento milimétrico', 'Conexão elétrica segura', 'Acabamento sem sujeira'],
    highlight: true,
  },
  {
    emoji: '🏠',
    title: 'Coifa de Parede',
    description: 'Fixação segura de coifa de parede em alvenaria ou revestimento porcelanato, preservando a estética da sua cozinha gourmet.',
    features: ['Fixação nivelada na parede', 'Proteção de revestimentos', 'Vedação contra vibração', 'Testes de exaustão'],
    highlight: false,
  },
  {
    emoji: '🛠️',
    title: 'Teto de Gesso, Duto e Acabamento',
    description: 'Preparação de passagem de duto, fixação estrutural acima do forro de gesso e instalação de chaminé decorativa com vedação correta.',
    features: ['Instalação em teto de gesso', 'Passagem e fixação de duto', 'Ajuste de chaminé e acabamento', 'Garantia de 90 dias'],
    highlight: false,
  },
];

const installationFaq = [
  {
    question: 'Vocês instalam coifa de ilha em teto de gesso?',
    answer: 'Sim. Realizamos a ancoragem estrutural adequada acima do forro de gesso para garantir segurança total, nivelamento perfeito e acabamento limpo na sua cozinha planejada.',
  },
  {
    question: 'Vocês fazem instalação de duto e acabamento da chaminé?',
    answer: 'Sim. Fazemos a passagem e fixação do duto de exaustão, ajustes de chaminé e vedação técnica para melhor desempenho e estética.',
  },
  {
    question: 'Atendem coifas de ilha e de parede?',
    answer: 'Sim. Instalamos tanto coifas de ilha quanto coifas de parede em residências e apartamentos de Campina Grande.',
  },
  {
    question: 'Como agendar a instalação da minha coifa?',
    answer: 'Basta chamar no WhatsApp informando o tipo de coifa (ilha ou parede) e seu bairro em Campina Grande para agendar sua visita.',
  },
];

const InstalacaoDeCoifa = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Instalação de Coifa em Campina Grande | VService";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Instalação de Coifa de ilha e parede em Campina Grande. Instalação em teto de gesso, duto e acabamento fino para cozinhas planejadas. Garantia de 90 dias."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar service="instalacaoCoifa" />

      <section className="relative min-h-[85vh] flex items-center bg-[#121212] text-white overflow-hidden pt-32 pb-16 lg:pt-36 lg:pb-16">
        <div className="absolute inset-0 z-0">
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero-coifa-residencial-sm.webp" />
            <img
              src="/hero-coifa-residencial.webp"
              alt="Instalação de Coifa de ilha em cozinha planejada em Campina Grande"
              aria-hidden="true"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </picture>
        </div>

        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(to right, #0F0F0F 0%, rgba(15,15,15,0.96) 45%, rgba(15,15,15,0.80) 70%, rgba(15,15,15,0.35) 100%)`
          }}
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#25D366]" />
              <span className="text-xs font-semibold text-gray-200 uppercase tracking-wider">Cozinhas Planejadas · Campina Grande</span>
            </div>

            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Instalação de Coifa em{" "}
              <span className="text-[#FF6A00] font-extrabold">Campina Grande</span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg mb-6 max-w-xl leading-relaxed">
              Instalação residencial de coifa de ilha e coifa de parede com estrutura para teto de gesso, passagem de duto e acabamento impecável na sua cozinha planejada.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 text-xs sm:text-sm font-semibold text-white">
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <CheckCircle size={16} className="text-[#FF6A00]" /> Garantia de 90 dias
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <Clock size={16} className="text-[#FF6A00]" /> Agende sua visita
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <ShieldCheck size={16} className="text-[#FF6A00]" /> Acabamento fino
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={getWhatsAppUrl('instalacaoCoifa')}
                onClick={(e) => {
                  e.currentTarget.href = getWhatsAppUrl('instalacaoCoifa');
                  handleWhatsAppClick('instalacaoCoifa');
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-extrabold text-lg uppercase tracking-wide px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-xl shadow-green-500/25"
              >
                <MessageCircle size={22} />
                Agendar Instalação
              </a>
              <a
                href={TEL_LINK}
                onClick={reportarConversaoTelefone}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all backdrop-blur-sm"
              >
                📞 {DISPLAY_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />

      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-4">
              Padrão de <span className="gradient-text">Instalação</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Cuidado técnico em cada detalhe para proteger seu teto de gesso, marcenaria e revestimentos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {installationServices.map((service) => (
              <div
                key={service.title}
                className={`relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 ${
                  service.highlight
                    ? 'bg-gradient-to-br from-[#121212] to-[#1E1E1E] text-white shadow-2xl shadow-neutral-900/20 ring-2 ring-[#FF6D00]/30'
                    : 'bg-[#F8F9FA] hover:bg-white hover:shadow-xl border border-gray-100'
                }`}
              >
                <div className="text-4xl mb-4">{service.emoji}</div>
                <h3 className={`text-xl font-bold mb-3 ${service.highlight ? 'text-white' : 'text-[#121212]'}`}>
                  {service.title}
                </h3>
                <p className={`text-sm mb-5 leading-relaxed ${service.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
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
                <a
                  href={getWhatsAppUrl('instalacaoCoifa')}
                  onClick={(e) => {
                    e.currentTarget.href = getWhatsAppUrl('instalacaoCoifa');
                    handleWhatsAppClick('instalacaoCoifa');
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full font-semibold text-sm py-3 rounded-xl transition-all ${
                    service.highlight
                      ? 'bg-[#25D366] hover:bg-[#20BD5A] text-white'
                      : 'bg-[#121212] hover:bg-[#1E1E1E] text-white'
                  }`}
                >
                  <MessageCircle size={16} />
                  Solicitar Atendimento
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Location
        city="Campina Grande – Paraíba, PB"
        description="Instalação residencial de coifas de ilha e parede nos principais bairros e condomínios de Campina Grande."
        neighborhoods={CAMPINA_NEIGHBORHOODS}
      />

      <section id="faq" className="py-20 bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-4">
              Dúvidas <span className="gradient-text">Frequentes</span>
            </h2>
          </div>
          <div className="space-y-3">
            {installationFaq.map((item, idx) => (
              <div key={item.question} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-[#121212] pr-4">{item.question}</span>
                  <ChevronDown size={20} className={`shrink-0 text-[#FF6D00] transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
                </button>
                {openIndex === idx && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer service="instalacaoCoifa" />
      <WhatsAppFloat />
    </div>
  );
};

export default InstalacaoDeCoifa;
