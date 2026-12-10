import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/properties';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreClick: () => void;
}

const PROOF_METRICS = [
  {
    value: 'R$ 2,4 bi',
    label: 'Em volume geral de vendas intermediado nos últimos 24 meses',
  },
  {
    value: '94%',
    label: 'Das aquisições concluídas via carteira off-market reservada',
  },
  {
    value: '15 min',
    label: 'Tempo médio de retorno do consultor especialista no WhatsApp',
  },
  {
    value: '38 imóveis',
    label: 'Residências auditadas jurídica e estruturalmente em 2026',
  },
];

export function Hero({ onExploreClick }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-[#E2E2DC] bg-[#F8F8F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:pt-8 lg:pb-12">
        {/* Dominant 16:9 Architectural Showcase */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[620px] rounded-xl overflow-hidden bg-[#1B1F1D]">
          <ResilientImage
            src={IMAGES.heroVilla}
            alt="Residência modernista em concreto aparente e madeira cumaru iluminada ao entardecer com piscina de borda infinita"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Carvalho Imóveis Private — Residência Guianas"
          />

          {/* Measured contrast scrim >= 4.5:1 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D100E]/90 via-[#0D100E]/45 to-[#0D100E]/15"
          />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4DCD7] mb-3">
                São Paulo · Rio de Janeiro · Fazenda Boa Vista · Trancoso · Flórida (EUA)
              </p>

              <h1
                id="hero-heading"
                className="font-display text-white font-semibold tracking-tight leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Arquitetura singular nos endereços mais reservados do país
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#E6EAE7] leading-relaxed max-w-xl">
                Curadoria imobiliária de alto padrão com busca precisa, tour virtual interativo em 360° e atendimento consultivo imediato via WhatsApp.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white text-[#141615] text-sm font-semibold rounded-md hover:bg-[#EFEFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explorar Acervo Privado</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip below hero */}
        <div className="mt-8 pt-8 border-t border-[#E2E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#141615] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm text-[#4A504C] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
