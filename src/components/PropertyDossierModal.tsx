import { useEffect, useState } from 'react';
import { Check, Compass, MessageCircle, X } from 'lucide-react';
import { Property } from '../types/realEstate';
import { buildPropertyWhatsAppUrl, formatNumber, formatPropertyPrice } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface PropertyDossierModalProps {
  property: Property | null;
  onClose: () => void;
  onLaunchTour: (property: Property) => void;
  onScheduleVisit: (property: Property) => void;
}

export function PropertyDossierModal({
  property,
  onClose,
  onLaunchTour,
  onScheduleVisit,
}: PropertyDossierModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const activePhoto = property.gallery[selectedImageIdx] ?? {
    src: property.heroImage,
    alt: property.heroImageAlt,
    caption: property.subtitle,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-50 bg-[#0D100E]/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto flex items-start sm:items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E2E2DC] rounded-xl max-w-4xl w-full overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E2DC] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#5D645F]">
              {property.code} · {property.type} · {property.neighborhood}, {property.city}
              {property.offMarket ? ' · Off-Market' : ''}
            </p>
            <h2
              id="dossier-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#141615] truncate"
            >
              {property.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê do imóvel"
            className="w-11 h-11 rounded-md border border-[#E2E2DC] flex items-center justify-center text-[#141615] hover:bg-[#EFEFEA] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#E8E7E1]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
                fallbackTitle={property.title}
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#4A504C]">{activePhoto.caption}</p>
              {property.gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  {property.gallery.map((item, idx) => (
                    <button
                      key={item.caption}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`Ver foto ${idx + 1}: ${item.caption}`}
                      aria-pressed={idx === selectedImageIdx}
                      className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded border transition-colors cursor-pointer ${
                        idx === selectedImageIdx
                          ? 'bg-[#133A2B] text-white border-[#133A2B]'
                          : 'bg-[#F8F8F6] text-[#4A504C] border-[#D6D6CE] hover:text-[#141615]'
                      }`}
                    >
                      Foto {idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E2E2DC] tabular-nums">
            <div>
              <p className="text-xs text-[#5D645F]">Valor de Venda</p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#141615] mt-0.5">
                {formatPropertyPrice(property.price, property.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5D645F]">Área Privativa</p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#141615] mt-0.5">
                {formatNumber(property.areaSqm)} m²
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5D645F]">Dormitórios</p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#141615] mt-0.5">
                {property.suites} suítes
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5D645F]">Vagas Privativas</p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#141615] mt-0.5">
                {property.parkingSpaces} vagas
              </p>
            </div>
          </div>

          {/* Description & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-sm font-semibold text-[#141615]">Memorial Descritivo</h3>
              <p className="text-sm text-[#4A504C] leading-relaxed">{property.description}</p>

              <div className="pt-2 space-y-2">
                <h4 className="text-sm font-semibold text-[#141615]">Diferenciais Auditados</h4>
                <ul className="space-y-2">
                  {property.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A504C]">
                      <Check
                        className="w-4 h-4 text-[#133A2B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#F8F8F6] border border-[#E2E2DC] rounded-lg p-5 space-y-3 h-fit">
              <h3 className="text-sm font-semibold text-[#141615]">Ficha Técnica</h3>
              <dl className="space-y-2.5 text-sm tabular-nums">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5D645F]">Projeto Arquitetônico</dt>
                  <dd className="font-medium text-[#141615] text-right">{property.architect}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5D645F]">Conclusão / Reforma</dt>
                  <dd className="font-medium text-[#141615]">{property.yearBuilt}</dd>
                </div>
                {property.landSqm && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5D645F]">Terreno</dt>
                    <dd className="font-medium text-[#141615]">
                      {formatNumber(property.landSqm)} m²
                    </dd>
                  </div>
                )}
                {property.condoFeeMonthly && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5D645F]">
                      {property.currency === 'USD' ? 'HOA / mês' : 'Condomínio / mês'}
                    </dt>
                    <dd className="font-medium text-[#141615]">
                      {formatPropertyPrice(property.condoFeeMonthly, property.currency)}
                    </dd>
                  </div>
                )}
                {property.iptuAnnual && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5D645F]">
                      {property.currency === 'USD' ? 'Property Tax / ano' : 'IPTU / ano'}
                    </dt>
                    <dd className="font-medium text-[#141615]">
                      {formatPropertyPrice(property.iptuAnnual, property.currency)}
                    </dd>
                  </div>
                )}
              </dl>
              {property.specialistNote && (
                <p className="text-xs text-[#133A2B] font-medium pt-1">
                  {property.specialistNote}
                </p>
              )}

              <div className="pt-3 border-t border-[#E2E2DC] flex flex-col gap-2.5">
                {property.hasVirtualTour && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onLaunchTour(property);
                    }}
                    className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir Tour Virtual 360°</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onScheduleVisit(property);
                  }}
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium bg-white border border-[#D6D6CE] text-[#141615] rounded-md hover:bg-[#EFEFEA] transition-colors cursor-pointer"
                >
                  Agendar Visita Privada
                </button>

                <a
                  href={buildPropertyWhatsAppUrl(property)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#133A2B] bg-[#F2F5F3] border border-[#D3DFD8] rounded-md hover:bg-[#E5ECE8] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Conversar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
