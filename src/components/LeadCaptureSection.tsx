import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { ContactPreference, LeadSubmission, Property } from '../types/realEstate';
import {
  buildLeadWhatsAppUrl,
  buildWhatsAppUrl,
  CONCIERGE_DISPLAY_PHONE,
  formatPhoneInput,
  formatPropertyPrice,
} from '../utils/whatsapp';

interface LeadCaptureSectionProps {
  selectedProperty: Property | null;
  onClearSelectedProperty: () => void;
  onSubmitLead: (lead: LeadSubmission) => void;
}

const BUDGET_OPTIONS = [
  'R$ 10M a R$ 18M',
  'R$ 18M a R$ 30M',
  'R$ 30M a R$ 50M',
  'Acima de R$ 50M',
];

const REGION_OPTIONS = [
  'Jardins & Europa (SP)',
  'Itaim Bibi & Vila Nova (SP)',
  'Fazenda Boa Vista (Interior SP)',
  'Leblon & Ipanema (RJ)',
  'Trancoso & Litoral Norte',
  'Flórida — Miami, Coral Gables & Palm Beach',
  'Carteira Off-Market Geral',
];

const PREFERENCE_OPTIONS: ContactPreference[] = [
  'WhatsApp Imediato',
  'Ligação Privada',
  'E-mail com Dossiê PDF',
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  consentAccepted?: string;
}

export function LeadCaptureSection({
  selectedProperty,
  onClearSelectedProperty,
  onSubmitLead,
}: LeadCaptureSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[1]);
  const [regionInterest, setRegionInterest] = useState(REGION_OPTIONS[0]);
  const [contactPreference, setContactPreference] = useState<ContactPreference>('WhatsApp Imediato');
  const [notes, setNotes] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);

  useEffect(() => {
    if (selectedProperty) {
      setRegionInterest(`${selectedProperty.neighborhood} (${selectedProperty.city})`);
      const normalizedPrice =
        selectedProperty.currency === 'USD'
          ? selectedProperty.price * 5.5
          : selectedProperty.price;
      if (normalizedPrice <= 18000000) {
        setBudgetRange(BUDGET_OPTIONS[0]);
      } else if (normalizedPrice <= 30000000) {
        setBudgetRange(BUDGET_OPTIONS[1]);
      } else {
        setBudgetRange(BUDGET_OPTIONS[2]);
      }
      setSubmittedLead(null);
    }
  }, [selectedProperty]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo (mínimo 3 caracteres).';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um número de WhatsApp válido com DDD.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    if (!consentAccepted) {
      nextErrors.consentAccepted = 'Confirme a autorização para contato reservado.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      budgetRange,
      regionInterest,
      propertyCode: selectedProperty?.code,
      propertyTitle: selectedProperty?.title,
      contactPreference,
      notes: notes.trim(),
      consentAccepted,
    };

    onSubmitLead(newLead);
    setSubmittedLead(newLead);
    setErrors({});
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setConsentAccepted(false);
  };

  return (
    <section
      id="atendimento"
      aria-labelledby="atendimento-heading"
      className="py-16 lg:py-20 bg-white border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Concierge Pitch & Direct WhatsApp Entry */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#133A2B] mb-2">
                Atendimento Exclusivo & Captação de Preferências
              </p>
              <h2
                id="atendimento-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#141615] tracking-tight text-balance"
              >
                Receba oportunidades selecionadas e agende visitas privadas
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A504C] leading-relaxed">
                Compartilhe seu perfil de busca para receber dossiês completos, plantas arquitetônicas e acesso antecipado a imóveis off-market no Brasil e na Flórida diretamente com nossa mesa de especialistas.
              </p>
            </div>

            <div className="bg-[#F8F8F6] border border-[#E2E2DC] rounded-xl p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#5D645F]">Linha Direta Concierge</p>
                <p className="font-display text-2xl font-semibold text-[#141615] mt-1 tabular-nums">
                  {CONCIERGE_DISPLAY_PHONE}
                </p>
                <p className="text-xs text-[#4A504C] mt-1">
                  Atendimento imediato de segunda a domingo, das 8h às 21h.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  selectedProperty
                    ? `Olá, gostaria de falar com um consultor sobre o imóvel ${selectedProperty.title} (${selectedProperty.code}) e opções similares.`
                    : 'Olá, gostaria de falar com um sócio consultor da Carvalho Imóveis Private sobre imóveis de alto padrão.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-5 py-3 text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Iniciar Conversa no WhatsApp</span>
              </a>

              <div className="flex items-start gap-2.5 pt-2 text-xs text-[#4A504C]">
                <ShieldCheck className="w-4 h-4 text-[#133A2B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Sigilo contratual garantido pela LGPD. Seus dados nunca são compartilhados com terceiros ou portais externos.
                </span>
              </div>
            </div>
          </div>

          {/* Right Form or Verified Confirmation State */}
          <div className="lg:col-span-7 bg-[#F8F8F6] border border-[#E2E2DC] rounded-xl p-6 sm:p-8">
            {submittedLead ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#133A2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#141615]">
                      Solicitação registrada com prioridade
                    </h3>
                    <p className="mt-1 text-sm text-[#4A504C] leading-relaxed">
                      Obrigado, {submittedLead.fullName}. Um consultor sênior especializado em{' '}
                      <strong>{submittedLead.regionInterest}</strong> entrará em contato via{' '}
                      <strong>{submittedLead.contactPreference}</strong> em até 15 minutos.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E2E2DC] rounded-lg p-5 space-y-2 text-sm">
                  <p className="font-medium text-[#141615]">Resumo do seu briefing:</p>
                  <p className="text-[#4A504C]">
                    Faixa de investimento: <span className="text-[#141615] font-medium">{submittedLead.budgetRange}</span>
                  </p>
                  <p className="text-[#4A504C]">
                    Região / Interesse: <span className="text-[#141615] font-medium">{submittedLead.regionInterest}</span>
                  </p>
                  {submittedLead.propertyTitle && (
                    <p className="text-[#4A504C]">
                      Imóvel selecionado:{' '}
                      <span className="text-[#141615] font-medium">
                        {submittedLead.propertyTitle} ({submittedLead.propertyCode})
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildLeadWhatsAppUrl(submittedLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-5 py-3 text-sm font-semibold bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar Briefing Direto pelo WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    className="min-h-[44px] px-5 py-3 text-sm font-medium bg-white border border-[#D6D6CE] text-[#141615] rounded-md hover:bg-[#EFEFEA] transition-colors cursor-pointer"
                  >
                    Nova Solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {selectedProperty && (
                  <div className="bg-white border border-[#D3DFD8] rounded-lg p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#133A2B]">Imóvel vinculado ao interesse</p>
                      <p className="text-sm font-semibold text-[#141615] truncate">
                        {selectedProperty.title} ({selectedProperty.code}) — {formatPropertyPrice(selectedProperty.price, selectedProperty.currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClearSelectedProperty}
                      className="text-xs font-medium text-[#4A504C] hover:text-[#141615] underline shrink-0 py-1 px-2 cursor-pointer"
                    >
                      Remover
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-nome"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      Nome completo <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lead-nome"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'erro-lead-nome' : undefined}
                      placeholder="Ex: Ricardo Almeida"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md"
                    />
                    {errors.fullName && (
                      <p id="erro-lead-nome" role="alert" className="mt-1.5 text-xs text-[#9B1C1C]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-whatsapp"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      WhatsApp / Telefone <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lead-whatsapp"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'erro-lead-whatsapp' : undefined}
                      placeholder="(11) 99999-9999"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md tabular-nums"
                    />
                    {errors.phone && (
                      <p id="erro-lead-whatsapp" role="alert" className="mt-1.5 text-xs text-[#9B1C1C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      E-mail corporativo ou pessoal <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lead-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'erro-lead-email' : undefined}
                      placeholder="nome@empresa.com.br"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md"
                    />
                    {errors.email && (
                      <p id="erro-lead-email" role="alert" className="mt-1.5 text-xs text-[#9B1C1C]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-budget"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      Faixa de investimento prevista
                    </label>
                    <select
                      id="lead-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-regiao"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      Região de preferência
                    </label>
                    <select
                      id="lead-regiao"
                      value={
                        REGION_OPTIONS.includes(regionInterest) ? regionInterest : 'custom'
                      }
                      onChange={(e) => setRegionInterest(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md"
                    >
                      {!REGION_OPTIONS.includes(regionInterest) && (
                        <option value="custom">{regionInterest}</option>
                      )}
                      {REGION_OPTIONS.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-canal"
                      className="block text-xs font-medium text-[#141615] mb-1.5"
                    >
                      Canal preferido para retorno
                    </label>
                    <select
                      id="lead-canal"
                      value={contactPreference}
                      onChange={(e) =>
                        setContactPreference(e.target.value as ContactPreference)
                      }
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md"
                    >
                      {PREFERENCE_OPTIONS.map((pref) => (
                        <option key={pref} value={pref}>
                          {pref}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-observacoes"
                    className="block text-xs font-medium text-[#141615] mb-1.5"
                  >
                    Critérios específicos ou melhor horário para visita (opcional)
                  </label>
                  <textarea
                    id="lead-observacoes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Busco planta térrea com no mínimo 5 suítes, piscina aquecida e segurança 24h..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#141615] bg-white border border-[#D6D6CE] rounded-md resize-y"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      aria-invalid={Boolean(errors.consentAccepted)}
                      aria-describedby={errors.consentAccepted ? 'erro-lead-lgpd' : undefined}
                      className="w-4 h-4 mt-0.5 accent-[#133A2B] rounded shrink-0"
                    />
                    <span className="text-xs text-[#4A504C] leading-relaxed">
                      Concordo em receber atendimento consultivo reservado da Carvalho Imóveis Private por WhatsApp, telefone ou e-mail conforme a LGPD.
                    </span>
                  </label>
                  {errors.consentAccepted && (
                    <p id="erro-lead-lgpd" role="alert" className="mt-1 text-xs text-[#9B1C1C]">
                      {errors.consentAccepted}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 py-3 text-sm font-semibold bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors cursor-pointer"
                >
                  Solicitar Dossiê e Atendimento Exclusivo
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
