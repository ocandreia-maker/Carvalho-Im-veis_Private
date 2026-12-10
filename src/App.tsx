import { useEffect, useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CurationAndProof } from './components/CurationAndProof';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { LeadDeskDrawer } from './components/LeadDeskDrawer';
import { PropertyDossierModal } from './components/PropertyDossierModal';
import { PropertySearchSection } from './components/PropertySearchSection';
import { VirtualTourStudio } from './components/VirtualTourStudio';
import { PROPERTIES } from './data/properties';
import { FilterState, LeadSubmission, Property } from './types/realEstate';
import { buildWhatsAppUrl, getNormalizedBRLPrice } from './utils/whatsapp';

const INITIAL_FILTERS: FilterState = {
  query: '',
  type: 'Todos',
  region: 'Todas',
  priceRange: 'all',
  minSuites: 0,
  minArea: 0,
  onlyVirtualTour: false,
  onlyOffMarket: false,
  onlyHeatedPool: false,
  onlyHelipadOrSecurity: false,
  sortBy: 'featured',
};

const FAVORITES_STORAGE_KEY = 'alameda_private_favorites_v1';
const LEADS_STORAGE_KEY = 'alameda_private_leads_v1';

export default function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [leads, setLeads] = useState<LeadSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(LEADS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as LeadSubmission[]) : [];
    } catch {
      return [];
    }
  });

  const [activeTourPropertyId, setActiveTourPropertyId] = useState<string>(PROPERTIES[0].id);
  const [isTourFullscreen, setIsTourFullscreen] = useState(false);
  const [dossierProperty, setDossierProperty] = useState<Property | null>(null);
  const [leadTargetProperty, setLeadTargetProperty] = useState<Property | null>(null);
  const [isLeadDeskOpen, setIsLeadDeskOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors
    }
  }, [leads]);

  const filteredProperties = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase();

    const matched = PROPERTIES.filter((p) => {
      if (queryLower) {
        const haystack = [
          p.code,
          p.title,
          p.subtitle,
          p.neighborhood,
          p.city,
          p.region,
          p.architect,
          p.type,
          ...p.amenities,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(queryLower)) return false;
      }

      if (filters.type !== 'Todos' && p.type !== filters.type) return false;
      if (filters.region !== 'Todas' && p.region !== filters.region) return false;

      const normalizedPrice = getNormalizedBRLPrice(p.price, p.currency);

      if (filters.priceRange === 'up-to-15m' && normalizedPrice > 15000000) return false;
      if (
        filters.priceRange === '15m-to-25m' &&
        (normalizedPrice < 15000000 || normalizedPrice > 25000000)
      ) {
        return false;
      }
      if (filters.priceRange === 'above-25m' && normalizedPrice <= 25000000) return false;

      if (filters.minSuites > 0 && p.suites < filters.minSuites) return false;
      if (filters.minArea > 0 && p.areaSqm < filters.minArea) return false;

      if (filters.onlyVirtualTour && !p.hasVirtualTour) return false;
      if (filters.onlyOffMarket && !p.offMarket) return false;
      if (
        filters.onlyHeatedPool &&
        !p.amenities.some((a) => a.toLowerCase().includes('piscina'))
      ) {
        return false;
      }
      if (
        filters.onlyHelipadOrSecurity &&
        !p.amenities.some(
          (a) =>
            a.toLowerCase().includes('heliponto') || a.toLowerCase().includes('segurança')
        )
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...matched];
    if (filters.sortBy === 'price-asc') {
      sorted.sort(
        (a, b) =>
          getNormalizedBRLPrice(a.price, a.currency) -
          getNormalizedBRLPrice(b.price, b.currency)
      );
    } else if (filters.sortBy === 'price-desc') {
      sorted.sort(
        (a, b) =>
          getNormalizedBRLPrice(b.price, b.currency) -
          getNormalizedBRLPrice(a.price, a.currency)
      );
    } else if (filters.sortBy === 'area-desc') {
      sorted.sort((a, b) => b.areaSqm - a.areaSqm);
    }
    return sorted;
  }, [filters]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleOpenVirtualTour = (property: Property) => {
    setActiveTourPropertyId(property.id);
    setIsTourFullscreen(true);
  };

  const handleScheduleVisit = (property: Property) => {
    setIsTourFullscreen(false);
    setLeadTargetProperty(property);
    scrollToSection('atendimento');
  };

  const handleSubmitLead = (newLead: LeadSubmission) => {
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleClearLeads = () => {
    setLeads([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#141615]">
      <Header onConsultClick={() => scrollToSection('atendimento')} />

      <main id="conteudo-principal" className="flex-1">
        <Hero onExploreClick={() => scrollToSection('acervo')} />

        <PropertySearchSection
          properties={filteredProperties}
          filters={filters}
          onChangeFilters={setFilters}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenVirtualTour={handleOpenVirtualTour}
          onOpenDossier={setDossierProperty}
          onRequestLeadForProperty={handleScheduleVisit}
        />

        <VirtualTourStudio
          properties={PROPERTIES}
          activePropertyId={activeTourPropertyId}
          onSelectPropertyId={setActiveTourPropertyId}
          onScheduleVisit={handleScheduleVisit}
          isFullscreen={false}
          onToggleFullscreen={setIsTourFullscreen}
        />

        <CurationAndProof />

        <LeadCaptureSection
          selectedProperty={leadTargetProperty}
          onClearSelectedProperty={() => setLeadTargetProperty(null)}
          onSubmitLead={handleSubmitLead}
        />
      </main>

      <Footer leadCount={leads.length} onOpenLeadDesk={() => setIsLeadDeskOpen(true)} />

      {/* Fullscreen Tour Modal when triggered from Property Card or Tour Toolbar */}
      {isTourFullscreen && (
        <VirtualTourStudio
          properties={PROPERTIES}
          activePropertyId={activeTourPropertyId}
          onSelectPropertyId={setActiveTourPropertyId}
          onScheduleVisit={handleScheduleVisit}
          isFullscreen={true}
          onToggleFullscreen={setIsTourFullscreen}
        />
      )}

      {/* Property Technical Dossier Modal */}
      <PropertyDossierModal
        property={dossierProperty}
        onClose={() => setDossierProperty(null)}
        onLaunchTour={handleOpenVirtualTour}
        onScheduleVisit={handleScheduleVisit}
      />

      {/* Agency Lead Management Drawer */}
      <LeadDeskDrawer
        open={isLeadDeskOpen}
        leads={leads}
        onClose={() => setIsLeadDeskOpen(false)}
        onClearLeads={handleClearLeads}
      />

      {/* Discreet Floating WhatsApp Concierge FAB (respects 15% mobile sticky cap) */}
      <a
        href={buildWhatsAppUrl(
          'Olá, equipe Carvalho Imóveis Private. Gostaria de atendimento exclusivo para imóveis de alto padrão.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Atendimento imediato via WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#133A2B] text-white shadow-lg border border-white/15 hover:bg-[#0D291E] transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
          WhatsApp Concierge
        </span>
      </a>
    </div>
  );
}
