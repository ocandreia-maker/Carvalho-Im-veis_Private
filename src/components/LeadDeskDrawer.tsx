import { useEffect } from 'react';
import { Download, MessageCircle, Trash2, X } from 'lucide-react';
import { LeadSubmission } from '../types/realEstate';
import { buildLeadWhatsAppUrl } from '../utils/whatsapp';

interface LeadDeskDrawerProps {
  open: boolean;
  leads: LeadSubmission[];
  onClose: () => void;
  onClearLeads: () => void;
}

export function LeadDeskDrawer({ open, leads, onClose, onClearLeads }: LeadDeskDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const exportCsv = () => {
    const header = [
      'Data',
      'Nome',
      'WhatsApp',
      'Email',
      'Faixa',
      'Regiao',
      'Imovel',
      'Preferencia',
      'Observacoes',
    ];
    const rows = leads.map((l) => [
      new Date(l.createdAt).toLocaleString('pt-BR'),
      l.fullName,
      l.phone,
      l.email,
      l.budgetRange,
      l.regionInterest,
      l.propertyTitle ? `${l.propertyTitle} (${l.propertyCode ?? ''})` : '-',
      l.contactPreference,
      l.notes.replace(/\n/g, ' '),
    ]);

    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `carvalho-imoveis-private-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-desk-title"
      className="fixed inset-0 z-50 bg-[#0D100E]/65 backdrop-blur-sm flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white h-full border-l border-[#E2E2DC] flex flex-col">
        <div className="px-6 py-4 border-b border-[#E2E2DC] flex items-center justify-between gap-4">
          <div>
            <h2 id="lead-desk-title" className="font-display text-2xl font-semibold text-[#141615]">
              Central de Leads Captados
            </h2>
            <p className="text-xs text-[#5D645F] tabular-nums">
              {leads.length} {leads.length === 1 ? 'registro salvo' : 'registros salvos'} neste navegador
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar central de leads"
            className="w-11 h-11 rounded-md border border-[#E2E2DC] flex items-center justify-center text-[#141615] hover:bg-[#EFEFEA] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {leads.length === 0 ? (
            <div className="border border-[#E2E2DC] rounded-lg p-6 text-center space-y-2 bg-[#F8F8F6]">
              <p className="text-sm font-medium text-[#141615]">Nenhum lead registrado ainda</p>
              <p className="text-xs text-[#5D645F] leading-relaxed">
                Sempre que um potencial comprador enviar o formulário de atendimento exclusivo, o contato fica disponível aqui para exportação e abordagem imediata no WhatsApp.
              </p>
            </div>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="border border-[#E2E2DC] rounded-lg p-4 space-y-2 bg-[#F8F8F6]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#141615]">{lead.fullName}</p>
                    <p className="text-xs text-[#5D645F] tabular-nums">
                      {lead.phone} · {lead.email}
                    </p>
                  </div>
                  <span className="text-xs text-[#5D645F] tabular-nums shrink-0">
                    {new Date(lead.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                <div className="text-xs text-[#4A504C] space-y-1 pt-1">
                  <p>
                    Investimento: <strong className="text-[#141615]">{lead.budgetRange}</strong>
                  </p>
                  <p>
                    Região: <strong className="text-[#141615]">{lead.regionInterest}</strong>
                  </p>
                  {lead.propertyTitle && (
                    <p>
                      Imóvel: <strong className="text-[#141615]">{lead.propertyTitle}</strong>
                    </p>
                  )}
                  <p>
                    Retorno: <strong className="text-[#141615]">{lead.contactPreference}</strong>
                  </p>
                  {lead.notes && <p className="italic text-[#5D645F]">“{lead.notes}”</p>}
                </div>

                <div className="pt-2">
                  <a
                    href={buildLeadWhatsAppUrl(lead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir Conversa no WhatsApp</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {leads.length > 0 && (
          <div className="p-4 border-t border-[#E2E2DC] bg-[#F8F8F6] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={exportCsv}
              className="flex-1 min-h-[44px] px-4 py-2 text-sm font-medium bg-[#133A2B] text-white rounded-md hover:bg-[#0D291E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Exportar CSV</span>
            </button>
            <button
              type="button"
              onClick={onClearLeads}
              aria-label="Limpar lista de leads salvos"
              className="min-h-[44px] px-4 py-2 text-sm font-medium border border-[#D6D6CE] bg-white text-[#141615] rounded-md hover:bg-[#EFEFEA] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Limpar</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
