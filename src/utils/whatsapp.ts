import { LeadSubmission, Property } from '../types/realEstate';

// Número institucional do concierge Carvalho Imóveis Private (formato E.164 sem '+' para wa.me)
export const CONCIERGE_WHATSAPP_NUMBER = '5511998421080';
export const CONCIERGE_DISPLAY_PHONE = '+55 (11) 99842-1080';

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatUSD(value: number): string {
  const formatted = new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 0,
  }).format(value);
  return `US$ ${formatted}`;
}

export function formatPropertyPrice(value: number, currency: 'BRL' | 'USD' = 'BRL'): string {
  return currency === 'USD' ? formatUSD(value) : formatBRL(value);
}

export function getNormalizedBRLPrice(value: number, currency: 'BRL' | 'USD' = 'BRL'): number {
  return currency === 'USD' ? value * 5.5 : value;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value);
}

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONCIERGE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyWhatsAppUrl(property: Property, fromVirtualTour = false): string {
  const priceText = formatPropertyPrice(property.price, property.currency);
  const isFlorida = property.region.includes('Flórida');
  const specialistPrefix = isFlorida ? 'gostaria de falar com o corretor especialista na Flórida sobre' : 'tenho interesse no';

  const intro = fromVirtualTour
    ? `Olá, acabei de explorar o Tour Virtual 360° do imóvel *${property.title}* (${property.code}) em ${property.neighborhood}, ${property.city}, e ${isFlorida ? 'gostaria de atendimento com nosso especialista da Flórida para receber o dossiê e agendar visita.' : 'gostaria de receber o dossiê completo e agendar uma visita privada.'}`
    : `Olá, ${specialistPrefix} imóvel *${property.title}* (${property.code}) em ${property.neighborhood}, ${property.city}, anunciado por ${priceText}. Poderia compartilhar mais detalhes?`;
  return buildWhatsAppUrl(intro);
}

export function buildLeadWhatsAppUrl(lead: LeadSubmission): string {
  const lines = [
    `Olá, equipe Carvalho Imóveis Private.`,
    `Acabei de registrar meu atendimento exclusivo no site:`,
    `• Nome: ${lead.fullName}`,
    `• Faixa de investimento: ${lead.budgetRange}`,
    `• Região de interesse: ${lead.regionInterest}`,
  ];
  if (lead.propertyTitle) {
    lines.push(`• Imóvel de referência: ${lead.propertyTitle} (${lead.propertyCode ?? ''})`);
  }
  lines.push(`• Preferência de retorno: ${lead.contactPreference}`);
  if (lead.notes.trim()) {
    lines.push(`• Observações: ${lead.notes.trim()}`);
  }
  return buildWhatsAppUrl(lines.join('\n'));
}
