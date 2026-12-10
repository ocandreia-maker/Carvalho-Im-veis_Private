import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Property, TourHotspot } from '../types/realEstate';
import { buildPropertyWhatsAppUrl, formatNumber, formatPropertyPrice } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface VirtualTourStudioProps {
  properties: Property[];
  activePropertyId: string;
  onSelectPropertyId: (id: string) => void;
  onScheduleVisit: (property: Property) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: (open: boolean) => void;
}

export function VirtualTourStudio({
  properties,
  activePropertyId,
  onSelectPropertyId,
  onScheduleVisit,
  isFullscreen = false,
  onToggleFullscreen,
}: VirtualTourStudioProps) {
  const tourProperties = properties.filter((p) => p.hasVirtualTour && p.tourRooms.length > 0);
  const activeProperty =
    tourProperties.find((p) => p.id === activePropertyId) ?? tourProperties[0];

  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [panPercent, setPanPercent] = useState(50);
  const [zoom, setZoom] = useState(1.18);
  const [activeHotspot, setActiveHotspot] = useState<TourHotspot | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; startPan: number } | null>(null);

  const activeRoom = activeProperty?.tourRooms[activeRoomIndex] ?? activeProperty?.tourRooms[0];

  useEffect(() => {
    setActiveRoomIndex(0);
    setActiveHotspot(null);
    const firstRoom = activeProperty?.tourRooms[0];
    setPanPercent(firstRoom?.defaultPan ?? 50);
    setZoom(1.18);
  }, [activeProperty?.id]);

  useEffect(() => {
    setActiveHotspot(null);
    setPanPercent(activeRoom?.defaultPan ?? 50);
  }, [activeRoomIndex, activeRoom?.defaultPan]);

  useEffect(() => {
    if (!isFullscreen || !onToggleFullscreen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleFullscreen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isFullscreen, onToggleFullscreen]);

  if (!activeProperty || !activeRoom) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startPan: panPercent };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const sensitivity = 0.14;
    const nextPan = Math.min(92, Math.max(8, dragStartRef.current.startPan - deltaX * sensitivity));
    setPanPercent(nextPan);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const panBy = (delta: number) => {
    setPanPercent((prev) => Math.min(92, Math.max(8, prev + delta)));
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => Number(Math.min(1.85, Math.max(1.0, prev + delta)).toFixed(2)));
  };

  const resetView = () => {
    setPanPercent(activeRoom.defaultPan ?? 50);
    setZoom(1.18);
    setActiveHotspot(null);
  };

  // Map panPercent (8..92) to translateX percentage safely inside scaled container
  const translateXPercent = (50 - panPercent) * 0.22;

  const studioContent = (
    <div className="bg-[#141615] text-white rounded-xl border border-[#2B302D] overflow-hidden">
      {/* Studio Top Toolbar */}
      <div className="px-4 sm:px-6 py-4 border-b border-[#2B302D] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A9B4AD]">
            <Compass className="w-4 h-4 text-[#8AB8A2]" aria-hidden="true" />
            <span>Tour Virtual Interativo 360°</span>
          </div>

          <div>
            <label htmlFor={`tour-select-${isFullscreen ? 'modal' : 'inline'}`} className="sr-only">
              Selecionar residência para o tour virtual
            </label>
            <select
              id={`tour-select-${isFullscreen ? 'modal' : 'inline'}`}
              value={activeProperty.id}
              onChange={(e) => onSelectPropertyId(e.target.value)}
              className="min-h-[40px] px-3 py-1.5 text-sm font-medium bg-[#1E2220] text-white border border-[#353B37] rounded-md"
            >
              {tourProperties.map((prop) => (
                <option key={prop.id} value={prop.id}>
                  {prop.title} — {prop.neighborhood} ({formatPropertyPrice(prop.price, prop.currency)})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Room switcher tabs */}
          <div
            role="tablist"
            aria-label="Ambientes do tour virtual"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#1E2220] rounded-lg"
          >
            {activeProperty.tourRooms.map((room, index) => {
              const selected = index === activeRoomIndex;
              return (
                <button
                  key={room.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveRoomIndex(index)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#133A2B] text-white'
                      : 'text-[#C2CBC5] hover:text-white hover:bg-[#2A2F2C]'
                  }`}
                >
                  {room.name}
                </button>
              );
            })}
          </div>

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={() => onToggleFullscreen(!isFullscreen)}
              aria-label={isFullscreen ? 'Sair do modo tela cheia' : 'Expandir tour virtual em tela cheia'}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium bg-[#1E2220] text-white border border-[#353B37] rounded-md hover:bg-[#2A2F2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Fechar</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Tela Cheia</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Panoramic Viewport + Architectural Floorplan & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Panoramic Interactive Stage (8 cols) */}
        <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] lg:min-h-[500px] bg-[#0D0F0E] overflow-hidden select-none">
          <div
            role="application"
            aria-label={`Visor panorâmico do ambiente ${activeRoom.name}. Arraste ou use os botões de navegação para explorar.`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                panBy(-8);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                panBy(8);
              } else if (e.key === '+' || e.key === '=') {
                e.preventDefault();
                adjustZoom(0.15);
              } else if (e.key === '-') {
                e.preventDefault();
                adjustZoom(-0.15);
              }
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative w-full h-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {/* Transformed panoramic image + hotspots layer */}
            <div
              className="relative w-full h-full transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${zoom}) translate3d(${translateXPercent}%, 0, 0)`,
              }}
            >
              <ResilientImage
                src={activeRoom.image}
                alt={activeRoom.imageAlt}
                className="w-full h-full object-cover pointer-events-none"
                fallbackTitle={`${activeProperty.title} — ${activeRoom.name}`}
              />

              {/* Interactive Architectural Hotspots */}
              {activeRoom.hotspots.map((spot) => {
                const isSelected = activeHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(isSelected ? null : spot)}
                    aria-expanded={isSelected}
                    aria-label={`Detalhe construtivo: ${spot.title}`}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-transform cursor-pointer border ${
                      isSelected
                        ? 'bg-[#133A2B] text-white border-white scale-110'
                        : 'bg-[#141615]/85 text-white border-white/75 hover:bg-[#133A2B] hover:scale-105'
                    }`}
                  >
                    <Info className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {/* Subtle top-left helper scrim */}
            <div className="absolute top-3 left-3 bg-[#141615]/80 backdrop-blur-sm border border-white/15 rounded-md px-3 py-1.5 text-xs text-[#E6EAE7] pointer-events-none">
              Arraste para girar a vista · Clique nos pontos para especificações
            </div>

            {/* Bottom Navigation Controls */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center gap-1 bg-[#141615]/85 backdrop-blur-sm border border-white/15 rounded-md p-1 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => panBy(-12)}
                  aria-label="Girar câmera para a esquerda"
                  className="w-10 h-10 flex items-center justify-center rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-mono tabular-nums text-[#D4DCD7]">
                  {Math.round((panPercent - 8) * (360 / 84))}°
                </span>
                <button
                  type="button"
                  onClick={() => panBy(12)}
                  aria-label="Girar câmera para a direita"
                  className="w-10 h-10 flex items-center justify-center rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="inline-flex items-center gap-1 bg-[#141615]/85 backdrop-blur-sm border border-white/15 rounded-md p-1 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => adjustZoom(-0.15)}
                  aria-label="Reduzir zoom"
                  className="w-10 h-10 flex items-center justify-center rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-mono tabular-nums text-[#D4DCD7]">
                  {zoom.toFixed(1)}x
                </span>
                <button
                  type="button"
                  onClick={() => adjustZoom(0.15)}
                  aria-label="Aumentar zoom"
                  className="w-10 h-10 flex items-center justify-center rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Resetar ângulo da câmera"
                  className="w-10 h-10 flex items-center justify-center rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Architectural Dossier & Floor Plan Sidebar (4 cols) */}
        <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-[#1A1D1B] border-t lg:border-t-0 lg:border-l border-[#2B302D] space-y-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs text-[#A9B4AD]">
                {activeProperty.code} · {activeProperty.neighborhood}, {activeProperty.city}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white mt-1">
                {activeProperty.title}
              </h3>
              <p className="text-sm text-[#C2CBC5] mt-1 tabular-nums">
                {activeRoom.name} · {activeRoom.areaLabel} · {formatNumber(activeProperty.areaSqm)} m² totais
              </p>
            </div>

            {/* Active Hotspot Specification Card OR Hotspot Directory */}
            {activeHotspot ? (
              <div className="p-4 rounded-lg bg-[#232825] border border-[#38403B] space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#8AB8A2]">Especificação Técnica</p>
                    <h4 className="text-sm font-semibold text-white mt-0.5">
                      {activeHotspot.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(null)}
                    aria-label="Fechar detalhe técnico"
                    className="p-1.5 text-[#A9B4AD] hover:text-white rounded cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-xs text-[#D4DCD7] font-medium">{activeHotspot.material}</p>
                <p className="text-xs text-[#B6C0BA] leading-relaxed">{activeHotspot.detail}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#A9B4AD]">
                  Pontos de interesse neste ambiente
                </p>
                <div className="space-y-1.5">
                  {activeRoom.hotspots.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot)}
                      className="w-full text-left px-3 py-2.5 min-h-[40px] rounded-md bg-[#232825] hover:bg-[#2B312D] border border-[#323834] text-xs text-white flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="truncate">{spot.title}</span>
                      <span className="text-[#8AB8A2] shrink-0">Ver detalhe</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Architectural SVG Floor Plan Navigator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#A9B4AD]">
                <span>Planta Esquemática</span>
                <span>Clique no ambiente</span>
              </div>

              <div className="bg-[#121413] border border-[#2B302D] rounded-lg p-3">
                <svg
                  viewBox="0 0 200 120"
                  role="img"
                  aria-label="Planta esquemática interativa dos ambientes do imóvel"
                  className="w-full h-28"
                >
                  {/* Architectural walls outline */}
                  <rect
                    x="14"
                    y="14"
                    width="172"
                    height="92"
                    fill="none"
                    stroke="#3C433F"
                    strokeWidth="1.5"
                  />
                  <line x1="14" y1="54" x2="115" y2="54" stroke="#2D3330" strokeWidth="1" />
                  <line x1="115" y1="14" x2="115" y2="106" stroke="#2D3330" strokeWidth="1" />
                  <rect
                    x="122"
                    y="62"
                    width="56"
                    height="36"
                    fill="#162922"
                    stroke="#2B4C3E"
                    strokeWidth="1"
                  />

                  {/* Clickable room camera nodes */}
                  {activeProperty.tourRooms.map((room, idx) => {
                    const cx = room.floorPlanNode.x * 2;
                    const cy = room.floorPlanNode.y * 1.2;
                    const isCurrent = idx === activeRoomIndex;
                    return (
                      <g
                        key={room.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Ir para ${room.name}`}
                        onClick={() => setActiveRoomIndex(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveRoomIndex(idx);
                          }
                        }}
                        className="cursor-pointer"
                      >
                        {isCurrent && (
                          <circle cx={cx} cy={cy} r="11" fill="#8AB8A2" fillOpacity="0.2" />
                        )}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isCurrent ? 6 : 4.5}
                          fill={isCurrent ? '#8AB8A2' : '#6A736E'}
                          stroke="#141615"
                          strokeWidth="1.5"
                        />
                        <text
                          x={cx}
                          y={cy - 9}
                          textAnchor="middle"
                          fill={isCurrent ? '#FFFFFF' : '#9AA49E'}
                          fontSize="7"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {room.name.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Tour Conversion CTAs */}
          <div className="pt-4 border-t border-[#2B302D] space-y-2.5">
            <button
              type="button"
              onClick={() => onScheduleVisit(activeProperty)}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold bg-white text-[#141615] rounded-md hover:bg-[#EFEFEA] transition-colors cursor-pointer"
            >
              Agendar Visita Presencial
            </button>

            <a
              href={buildPropertyWhatsAppUrl(activeProperty, true)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#194D39] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Solicitar Dossiê no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  if (isFullscreen) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Tour Virtual 360° — ${activeProperty.title}`}
        className="fixed inset-0 z-50 bg-[#0B0D0C]/90 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto flex items-center justify-center"
      >
        <div className="w-full max-w-[1320px]">{studioContent}</div>
      </div>
    );
  }

  return (
    <section
      id="tour-virtual"
      aria-labelledby="tour-virtual-heading"
      className="py-16 lg:py-20 bg-white border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#133A2B] mb-2">
              Inspeção Remota de Alta Fidelidade
            </p>
            <h2
              id="tour-virtual-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#141615] tracking-tight text-balance"
            >
              Explore acabamentos, insolação e fluxos antes da visita presencial
            </h2>
          </div>
          <p className="text-sm text-[#4A504C] max-w-md leading-relaxed">
            Navegue pelos ambientes em 360°, inspecione especificações construtivas e caminhe pela planta esquemática com total privacidade.
          </p>
        </div>

        {studioContent}
      </div>
    </section>
  );
}
