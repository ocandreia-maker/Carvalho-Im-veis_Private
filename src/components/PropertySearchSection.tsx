import { useState } from 'react';
import {
  Bookmark,
  Compass,
  FileText,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FilterState,
  PriceRangeKey,
  Property,
  PropertyType,
  Region,
  SortOption,
} from '../types/realEstate';
import { buildPropertyWhatsAppUrl, formatNumber, formatPropertyPrice } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface PropertySearchSectionProps {
  properties: Property[];
  filters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  favorites: string[];
  onToggleFavorite: (propertyId: string) => void;
  onOpenVirtualTour: (property: Property) => void;
  onOpenDossier: (property: Property) => void;
  onRequestLeadForProperty: (property: Property) => void;
}

const PROPERTY_TYPES: ('Todos' | PropertyType)[] = [
  'Todos',
  'Mansão Urbana',
  'Cobertura',
  'Casa de Condomínio',
  'Refúgio Litoral',
];

const REGIONS: ('Todas' | Region)[] = [
  'Todas',
  'Jardins & Europa',
  'Itaim & Vila Nova',
  'Fazenda Boa Vista',
  'Leblon & Ipanema',
  'Trancoso & Litoral',
  'Flórida (Miami & Palm Beach)',
];

export function PropertySearchSection({
  properties,
  filters,
  onChangeFilters,
  onResetFilters,
  favorites,
  onToggleFavorite,
  onOpenVirtualTour,
  onOpenDossier,
  onRequestLeadForProperty,
}: PropertySearchSectionProps) {
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const visibleProperties = showOnlyFavorites
    ? properties.filter((p) => favorites.includes(p.id))
    : properties;

  const activeAdvancedCount = [
    filters.region !== 'Todas',
    filters.priceRange !== 'all',
    filters.minSuites > 0,
    filters.minArea > 0,
    filters.onlyVirtualTour,
    filters.onlyOffMarket,
    filters.onlyHeatedPool,
    filters.onlyHelipadOrSecurity,
  ].filter(Boolean).length;

  return (
    <section
      id="acervo"
      aria-labelledby="acervo-heading"
      className="py-16 lg:py-20 bg-[#F8F8F6] border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#133A2B] mb-2">
              Portfólio Selecionado · Busca Avançada
            </p>
            <h2
              id="acervo-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#141615] tracking-tight text-balance"
            >
              Residências com curadoria arquitetônica e jurídica
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowOnlyFavorites((prev) => !prev)}
              aria-pressed={showOnlyFavorites}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showOnlyFavorites
                  ? 'bg-[#133A2B] text-white border-[#133A2B]'
                  : 'bg-white text-[#141615] border-[#D6D6CE] hover:bg-[#EFEFEA]'
              }`}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span>Salvos ({favorites.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              aria-controls="filtros-avancados-painel"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-md border border-[#D6D6CE] bg-white text-[#141615] hover:bg-[#EFEFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>
                Filtros Avançados{activeAdvancedCount > 0 ? ` (${activeAdvancedCount})` : ''}
              </span>
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white border border-[#E2E2DC] rounded-xl p-4 sm:p-6 mb-10 space-y-5">
          {/* Top row: Keyword input + Type Segmented Control */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="relative flex-1 min-w-0">
              <label htmlFor="busca-imovel" className="sr-only">
                Buscar por bairro, título, arquiteto ou código
              </label>
              <Search
                className="w-4 h-4 text-[#5D645F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="busca-imovel"
                type="search"
                value={filters.query}
                onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
                placeholder="Buscar por bairro, residência, arquiteto ou código (ex: Jardins, ALP-104)..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm text-[#141615] placeholder:text-[#6B726D] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md focus:bg-white transition-colors"
              />
            </div>

            <div
              role="group"
              aria-label="Filtrar por tipologia do imóvel"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F2EE] rounded-lg"
            >
              {PROPERTY_TYPES.map((type) => {
                const isActive = filters.type === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, type })}
                    aria-pressed={isActive}
                    className={`px-3 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#141615] shadow-sm'
                        : 'text-[#4A504C] hover:text-[#141615]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Advanced Filters */}
          {showAdvanced && (
            <div
              id="filtros-avancados-painel"
              className="pt-5 border-t border-[#E2E2DC] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label
                    htmlFor="filtro-regiao"
                    className="block text-xs font-medium text-[#4A504C] mb-1.5"
                  >
                    Região / Polo
                  </label>
                  <select
                    id="filtro-regiao"
                    value={filters.region}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        region: e.target.value as 'Todas' | Region,
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm text-[#141615] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md"
                  >
                    {REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-preco"
                    className="block text-xs font-medium text-[#4A504C] mb-1.5"
                  >
                    Faixa de Investimento
                  </label>
                  <select
                    id="filtro-preco"
                    value={filters.priceRange}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        priceRange: e.target.value as PriceRangeKey,
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm text-[#141615] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md"
                  >
                    <option value="all">Qualquer valor</option>
                    <option value="up-to-15m">Até R$ 15 milhões</option>
                    <option value="15m-to-25m">R$ 15M a R$ 25M</option>
                    <option value="above-25m">Acima de R$ 25 milhões</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-suites"
                    className="block text-xs font-medium text-[#4A504C] mb-1.5"
                  >
                    Suítes mínimas
                  </label>
                  <select
                    id="filtro-suites"
                    value={filters.minSuites}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, minSuites: Number(e.target.value) })
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm text-[#141615] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md"
                  >
                    <option value={0}>Qualquer quantidade</option>
                    <option value={4}>4+ suítes</option>
                    <option value={5}>5+ suítes</option>
                    <option value={6}>6+ suítes</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-area"
                    className="block text-xs font-medium text-[#4A504C] mb-1.5"
                  >
                    Área privativa mínima
                  </label>
                  <select
                    id="filtro-area"
                    value={filters.minArea}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, minArea: Number(e.target.value) })
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm text-[#141615] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md"
                  >
                    <option value={0}>Qualquer metragem</option>
                    <option value={500}>500+ m²</option>
                    <option value={700}>700+ m²</option>
                    <option value={850}>850+ m²</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-ordem"
                    className="block text-xs font-medium text-[#4A504C] mb-1.5"
                  >
                    Ordenar por
                  </label>
                  <select
                    id="filtro-ordem"
                    value={filters.sortBy}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, sortBy: e.target.value as SortOption })
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm text-[#141615] bg-[#F8F8F6] border border-[#D6D6CE] rounded-md"
                  >
                    <option value="featured">Curadoria em destaque</option>
                    <option value="price-desc">Maior valor</option>
                    <option value="price-asc">Menor valor</option>
                    <option value="area-desc">Maior área privativa</option>
                  </select>
                </div>
              </div>

              {/* Amenity & Availability Checkboxes + Reset */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                <fieldset className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <legend className="sr-only">Diferenciais do imóvel</legend>

                  <label className="inline-flex items-center gap-2 min-h-[40px] text-sm text-[#141615] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyVirtualTour}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, onlyVirtualTour: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#133A2B] rounded"
                    />
                    <span>Com Tour Virtual 360°</span>
                  </label>

                  <label className="inline-flex items-center gap-2 min-h-[40px] text-sm text-[#141615] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyOffMarket}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, onlyOffMarket: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#133A2B] rounded"
                    />
                    <span>Carteira Off-Market</span>
                  </label>

                  <label className="inline-flex items-center gap-2 min-h-[40px] text-sm text-[#141615] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyHeatedPool}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, onlyHeatedPool: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#133A2B] rounded"
                    />
                    <span>Piscina Aquecida</span>
                  </label>

                  <label className="inline-flex items-center gap-2 min-h-[40px] text-sm text-[#141615] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyHelipadOrSecurity}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, onlyHelipadOrSecurity: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#133A2B] rounded"
                    />
                    <span>Heliponto / Segurança 24h</span>
                  </label>
                </fieldset>

                <div className="flex items-center gap-4 shrink-0">
                  <span aria-live="polite" className="text-sm text-[#4A504C] tabular-nums">
                    {visibleProperties.length}{' '}
                    {visibleProperties.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowOnlyFavorites(false);
                      onResetFilters();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-sm font-medium text-[#133A2B] hover:bg-[#EFEFEA] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Limpar filtros</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Property Grid */}
        {visibleProperties.length === 0 ? (
          <div className="bg-white border border-[#E2E2DC] rounded-xl p-10 text-center max-w-xl mx-auto">
            <h3 className="font-display text-2xl font-semibold text-[#141615]">
              Nenhum imóvel corresponde exatamente a esses critérios
            </h3>
            <p className="mt-2 text-sm text-[#4A504C] leading-relaxed">
              Grande parte do nosso acervo permanece em regime confidencial off-market. Ajuste os filtros ou envie seu briefing para receber opções sob medida via WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowOnlyFavorites(false);
                  onResetFilters();
                }}
                className="px-4 py-2.5 min-h-[44px] text-sm font-medium border border-[#D6D6CE] text-[#141615] bg-white rounded-md hover:bg-[#EFEFEA] transition-colors cursor-pointer"
              >
                Restaurar acervo completo
              </button>
              <a
                href="#atendimento"
                className="px-4 py-2.5 min-h-[44px] inline-flex items-center text-sm font-medium text-white bg-[#133A2B] rounded-md hover:bg-[#0D291E] transition-colors"
              >
                Solicitar busca personalizada
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProperties.map((property) => {
              const isSaved = favorites.includes(property.id);
              return (
                <article
                  key={property.id}
                  className="bg-white border border-[#E2E2DC] rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#BDBDB2]"
                >
                  <div>
                    {/* 4:3 Photography */}
                    <div className="relative aspect-[4/3] bg-[#E8E7E1] overflow-hidden group">
                      <ResilientImage
                        src={property.heroImage}
                        alt={property.heroImageAlt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={property.title}
                      />

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(property.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Remover ${property.title} dos imóveis salvos`
                            : `Salvar ${property.title} nos favoritos`
                        }
                        className={`absolute top-3 right-3 w-11 h-11 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#133A2B] text-white'
                            : 'bg-white/95 text-[#141615] hover:bg-white'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Card Body — zero pill badge sandwiches, clean typographic metadata */}
                    <div className="p-6">
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#5D645F] mb-2">
                        <span>{property.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{property.type}</span>
                        {property.offMarket && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#133A2B]">Off-Market</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#141615] leading-tight">
                        <button
                          type="button"
                          onClick={() => onOpenDossier(property)}
                          className="text-left hover:text-[#133A2B] transition-colors cursor-pointer"
                        >
                          {property.title}
                        </button>
                      </h3>

                      <p className="mt-1 text-sm text-[#4A504C]">
                        {property.neighborhood}, {property.city}
                      </p>

                      <p className="mt-3 text-sm text-[#4A504C] leading-relaxed line-clamp-2">
                        {property.subtitle}
                      </p>

                      {/* Key Specs with tabular numerals and typographic separators */}
                      <div className="mt-4 pt-4 border-t border-[#EFEFEA] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#141615] tabular-nums">
                        <span>{formatNumber(property.areaSqm)} m²</span>
                        <span aria-hidden="true" className="text-[#BDBDB2]">·</span>
                        <span>{property.suites} suítes</span>
                        <span aria-hidden="true" className="text-[#BDBDB2]">·</span>
                        <span>{property.parkingSpaces} vagas</span>
                      </div>

                      <p className="mt-3 font-display text-2xl font-semibold text-[#141615] tabular-nums">
                        {formatPropertyPrice(property.price, property.currency)}
                      </p>
                      {property.specialistNote && (
                        <p className="mt-1 text-xs text-[#133A2B] font-medium">
                          {property.specialistNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-6 pb-6 pt-2 flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      {property.hasVirtualTour ? (
                        <button
                          type="button"
                          onClick={() => onOpenVirtualTour(property)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Compass className="w-4 h-4" aria-hidden="true" />
                          <span>Tour 360°</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRequestLeadForProperty(property)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Agendar Visita</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenDossier(property)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium border border-[#D6D6CE] text-[#141615] bg-white rounded-md hover:bg-[#EFEFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>Ver Dossiê</span>
                      </button>
                    </div>

                    <a
                      href={buildPropertyWhatsAppUrl(property)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#133A2B] bg-[#F2F5F3] border border-[#D3DFD8] rounded-md hover:bg-[#E5ECE8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Solicitar detalhes no WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
