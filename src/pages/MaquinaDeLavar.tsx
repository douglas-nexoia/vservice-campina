import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import BrandStrip from '../components/BrandStrip';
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
import { CAMPINA_NEIGHBORHOODS, LAUNDRY_BRANDS } from '../data/campina';

const washerServices = [
  {
    emoji: '⚙️',
    title: 'Mecânica & Centrifugação',
    description: 'Reparo completo em máquinas de lavar que não centrifugam, fazem barulho excessivo, vibram forte ou estão com cesto travado.',
    features: ['Troca de rolamentos e retentor', 'Substituição de atuador e correia', 'Troca de tirantes e suspensão', 'Eliminação de vazamentos'],
    highlight: true,
  },
  {
    emoji: '💧',
    title: 'Drenagem & Entrada de Água',
    description: 'Correção de falhas na bomba de drenagem, válvula de entrada de água, pressostato e mangueiras entupidas ou rompidas.',
    features: ['Eletrobomba de drenagem', 'Válvula de entrada de água', 'Sensor de nível (pressostato)', 'Desobstrução de filtro'],
    highlight: false,
  },
  {
    emoji: '⚡',
    title: 'Placas & Painel Eletrônico',
    description: 'Diagnóstico e substituição de placas de potência, interface, chicotes elétricos e travas de tampa com peças originais.',
    features: ['Placa de potência e interface', 'Trava de segurança da tampa', 'Correção de erros no painel', 'Garantia formal de 90 dias'],
    highlight: false,
  },
];

const washerFaq = [
  {
    question: 'Quais marcas de máquina de lavar vocês atendem em Campina Grande?',
    answer: 'Atendemos máquinas de lavar das marcas Samsung, LG, Electrolux, Brastemp e Midea, com peças originais e garantia de 90 dias.',
  },
  {
    question: 'Como funciona o atendimento no meu endereço?',
    answer: 'Você agenda sua visita pelo WhatsApp e nosso técnico vai até a sua residência em Campina Grande para avaliar o defeito e passar o orçamento antes do serviço.',
  },
  {
    question: 'O serviço tem garantia?',
    answer: 'Sim. Todos os consertos contam com garantia de 90 dias cobrindo mão de obra e peças originais substituídas.',
  },
  {
    question: 'Vocês resolvem máquina que não solta água ou não centrifuga?',
    answer: 'Sim. Realizamos a troca de eletrobomba, atuador, rolamentos, correia e reparo de placas eletrônicas diretamente na sua lavanderia.',
  },
];

const MaquinaDeLavar = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Conserto de Máquina de Lavar em Campina Grande | VService";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Conserto de Máquina de Lavar em Campina Grande. Atendimento rápido para Samsung, LG, Electrolux, Brastemp e Midea com garantia de 90 dias e peças originais."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar service="maquinaDeLavar" />

      <section className="relative min-h-[85vh] flex items-center bg-[#121212] text-white overflow-hidden pt-32 pb-16 lg:pt-36 lg:pb-16">
        <div className="absolute inset-0 z-0">
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero-maquina-de-lavar-sm.webp" />
            <img
              src="/hero-maquina-de-lavar.webp"
              alt="Conserto de Máquina de Lavar em Campina Grande"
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
              <span className="text-xs font-semibold text-gray-200 uppercase tracking-wider">Campina Grande · PB</span>
            </div>

            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Conserto de Máquina de Lavar em{" "}
              <span className="text-[#FF6A00] font-extrabold">Campina Grande</span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg mb-6 max-w-xl leading-relaxed">
              Assistência técnica especializada em máquinas de lavar Samsung, LG, Electrolux, Brastemp e Midea. Atendimento rápido no seu endereço com garantia de 90 dias e peças originais.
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
                href={getWhatsAppUrl('maquinaDeLavar')}
                onClick={(e) => {
                  e.currentTarget.href = getWhatsAppUrl('maquinaDeLavar');
                  handleWhatsAppClick('maquinaDeLavar');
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

      <BrandStrip title="Marcas de máquina de lavar que atendemos" brands={LAUNDRY_BRANDS} />
      <TrustBadges />

      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-4">
              Defeitos que <span className="gradient-text">Resolvemos</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Manutenção técnica de máquinas de lavar com peças originais e garantia de 90 dias em Campina Grande.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {washerServices.map((service) => (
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
                  href={getWhatsAppUrl('maquinaDeLavar')}
                  onClick={(e) => {
                    e.currentTarget.href = getWhatsAppUrl('maquinaDeLavar');
                    handleWhatsAppClick('maquinaDeLavar');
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
        description="Atendimento rápido em domicílio para máquinas de lavar nos principais bairros de Campina Grande."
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
            {washerFaq.map((item, idx) => (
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

      <Footer service="maquinaDeLavar" />
      <WhatsAppFloat />
    </div>
  );
};

export default MaquinaDeLavar;
