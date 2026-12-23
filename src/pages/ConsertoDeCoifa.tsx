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

const repairServices = [
  {
    emoji: '💨',
    title: 'Não puxa fumaça & Filtro',
    description: 'Diagnóstico da perda de sucção, desobstrução da saída de ar e limpeza técnica ou troca do filtro de gordura e carvão ativado.',
    features: ['Perda de sucção', 'Limpeza do filtro', 'Troca de filtro de carvão', 'Revisão de duto'],
    highlight: true,
  },
  {
    emoji: '⚙️',
    title: 'Motor & Barulho',
    description: 'Reparo e substituição de motor exaustor, turbina, capacitor e eliminação de ruídos e vibração excessiva durante o uso.',
    features: ['Troca de motor', 'Eliminação de barulho', 'Balanceamento de turbina', 'Capacitor e fiação'],
    highlight: false,
  },
  {
    emoji: '💡',
    title: 'Iluminação & Painel',
    description: 'Conserto de botões, painel touch ou mecânico, placa de comando e substituição de lâmpadas e fontes de iluminação LED.',
    features: ['Iluminação LED apagada', 'Botões e painel touch', 'Placa de comando', 'Garantia de 90 dias'],
    highlight: false,
  },
];

const repairFaq = [
  {
    question: 'Minha coifa não puxa fumaça como antes, o que pode ser?',
    answer: 'Pode ser saturação do filtro metálico ou de carvão ativado, obstrução no duto de saída ou perda de potência no motor exaustor. Avaliamos no local em Campina Grande.',
  },
  {
    question: 'Vocês consertam barulho forte e vibração na coifa?',
    answer: 'Sim. Verificamos a fixação, turbina, rolamentos do motor e folgas internas para restaurar o funcionamento silencioso.',
  },
  {
    question: 'Fazem reparo na iluminação LED e nos botões da coifa?',
    answer: 'Sim. Substituímos fontes, lâmpadas LED, interruptores, placas de comando e fiação danificada.',
  },
  {
    question: 'O serviço tem garantia?',
    answer: 'Sim. Todo conserto e manutenção conta com garantia de 90 dias e peças originais quando houver substituição.',
  },
];

const ConsertoDeCoifa = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Conserto e Manutenção de Coifa em Campina Grande | VService";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Conserto e manutenção de coifa residencial em Campina Grande. Coifa não puxa fumaça, barulho, motor, iluminação e limpeza do filtro. Garantia de 90 dias."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar service="consertoCoifa" />

      <section className="relative min-h-[85vh] flex items-center bg-[#121212] text-white overflow-hidden pt-32 pb-16 lg:pt-36 lg:pb-16">
        <div className="absolute inset-0 z-0">
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero-coifa-residencial-sm.webp" />
            <img
              src="/hero-coifa-residencial.webp"
              alt="Conserto e manutenção de coifa residencial em Campina Grande"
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
              <span className="text-xs font-semibold text-gray-200 uppercase tracking-wider">Manutenção Residencial · Campina Grande</span>
            </div>

            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Conserto e Manutenção de Coifa em{" "}
              <span className="text-[#FF6A00] font-extrabold">Campina Grande</span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg mb-6 max-w-xl leading-relaxed">
              Coifa que não puxa fumaça, fazendo barulho, com falha no motor, na iluminação ou precisando de limpeza do filtro? Atendimento rápido no seu endereço com garantia de 90 dias.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 text-xs sm:text-sm font-semibold text-white">
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <CheckCircle size={16} className="text-[#FF6A00]" /> Garantia de 90 dias
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <Clock size={16} className="text-[#FF6A00]" /> Agende sua visita
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
                <ShieldCheck size={16} className="text-[#FF6A00]" /> Peças originais
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={getWhatsAppUrl('consertoCoifa')}
                onClick={(e) => {
                  e.currentTarget.href = getWhatsAppUrl('consertoCoifa');
                  handleWhatsAppClick('consertoCoifa');
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-extrabold text-lg uppercase tracking-wide px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-xl shadow-green-500/25"
              >
                <MessageCircle size={22} />
                Agendar no WhatsApp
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
              O que <span className="gradient-text">Consertamos</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Manutenção completa para coifas residenciais de ilha e parede em Campina Grande.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {repairServices.map((service) => (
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
                  href={getWhatsAppUrl('consertoCoifa')}
                  onClick={(e) => {
                    e.currentTarget.href = getWhatsAppUrl('consertoCoifa');
                    handleWhatsAppClick('consertoCoifa');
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
        description="Atendimento rápido para conserto e manutenção de coifas residenciais nos bairros de Campina Grande."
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
            {repairFaq.map((item, idx) => (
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

      <Footer service="consertoCoifa" />
      <WhatsAppFloat />
    </div>
  );
};

export default ConsertoDeCoifa;
