const METHODOLOGY_STEPS = [
  {
    index: '01.',
    title: 'Auditoria Técnica e Matricular Prévia',
    description:
      'Cada residência passa por verificação de certidões, regularidade construtiva e conformidade de zoneamento antes de integrar o acervo.',
  },
  {
    index: '02.',
    title: 'Carteira Off-Market Confidencial',
    description:
      'Apresentamos oportunidades reservadas que não circulam em portais abertos, protegendo a privacidade patrimonial de compradores e proprietários.',
  },
  {
    index: '03.',
    title: 'Qualificação por Tour 360° e Concierge',
    description:
      'Você inspeciona acabamentos e insolação remotamente e agenda visitas presenciais objetivas diretamente pelo WhatsApp com o sócio responsável.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Antes de viajarmos para São Paulo, percorremos três residências pelo tour virtual e recebemos as fichas matriculares auditadas. Fechamos a aquisição no Jardim Europa em 19 dias sem exposições desnecessárias.',
    name: 'Henrique Vasconcellos',
    role: 'Sócio-fundador · Gestora Atlântico Capital',
    outcome: 'Aquisição off-market de R$ 31M concluída em 19 dias',
  },
  {
    quote:
      'Precisávamos de discrição absoluta para vender nossa cobertura no Itaim. A Carvalho Imóveis Private filtrou apenas quatro visitas pré-qualificadas e conduziu toda a negociação diretamente com o comprador final.',
    name: 'Mariana Albuquerque',
    role: 'Diretora Executiva · Grupo Alvorada Saúde',
    outcome: 'Venda direta em 4 visitas qualificadas',
  },
];

export function CurationAndProof() {
  return (
    <section
      id="curadoria"
      aria-labelledby="curadoria-heading"
      className="py-16 lg:py-20 bg-[#F8F8F6] border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Numbered Curatorial Process */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#133A2B] mb-2">
                Assessoria Imobiliária Privada
              </p>
              <h2
                id="curadoria-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#141615] tracking-tight text-balance"
              >
                Como conduzimos aquisições de alto padrão com rigor e discrição
              </h2>
            </div>

            <div className="divide-y divide-[#E2E2DC] border-y border-[#E2E2DC]">
              {METHODOLOGY_STEPS.map((step) => (
                <div key={step.index} className="py-6 flex gap-5">
                  <span className="font-display text-2xl font-semibold text-[#133A2B] tabular-nums shrink-0">
                    {step.index}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#141615]">{step.title}</h3>
                    <p className="text-sm text-[#4A504C] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Attributable Client Outcomes */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#133A2B] mb-2">
                Resultados Comprovados
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141615] tracking-tight">
                Relatos de compradores e proprietários atendidos
              </h3>
            </div>

            <div className="space-y-6">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="bg-white border border-[#E2E2DC] rounded-xl p-6 sm:p-7 space-y-4"
                >
                  <blockquote className="text-sm sm:text-base text-[#141615] leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="pt-4 border-t border-[#EFEFEA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#141615]">{item.name}</p>
                      <p className="text-xs text-[#5D645F]">{item.role}</p>
                    </div>
                    <p className="text-xs font-medium text-[#133A2B] tabular-nums">
                      {item.outcome}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
