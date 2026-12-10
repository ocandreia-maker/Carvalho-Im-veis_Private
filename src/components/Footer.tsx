import { CONCIERGE_DISPLAY_PHONE } from '../utils/whatsapp';

interface FooterProps {
  leadCount: number;
  onOpenLeadDesk: () => void;
}

export function Footer({ leadCount, onOpenLeadDesk }: FooterProps) {
  return (
    <footer className="bg-[#F8F8F6] py-12 text-sm text-[#4A504C]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-xl font-semibold text-[#141615]">Carvalho Imóveis Private</p>
          <p className="text-xs text-[#5D645F]">
            Alameda Gabriel Monteiro da Silva, Jardim Paulistano · São Paulo · CRECI-SP 41890-J
          </p>
          <p className="text-xs text-[#5D645F] tabular-nums">
            Concierge: {CONCIERGE_DISPLAY_PHONE} · private@carvalhoimoveisprivate.com.br
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#acervo" className="hover:text-[#141615] transition-colors">
            Acervo
          </a>
          <a href="#tour-virtual" className="hover:text-[#141615] transition-colors">
            Tour Virtual
          </a>
          <a href="#curadoria" className="hover:text-[#141615] transition-colors">
            Curadoria
          </a>
          <a href="#atendimento" className="hover:text-[#141615] transition-colors">
            Atendimento
          </a>
          <button
            type="button"
            onClick={onOpenLeadDesk}
            className="text-[#133A2B] font-medium hover:underline underline-offset-4 cursor-pointer py-2"
          >
            Gestão de Leads ({leadCount})
          </button>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#E2E2DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5D645F]">
        <p>© {new Date().getFullYear()} Carvalho Imóveis Private Negócios Imobiliários Ltda. Todos os direitos reservados.</p>
        <p>Valores e disponibilidade sujeitos a confirmação sem aviso prévio.</p>
      </div>
    </footer>
  );
}
