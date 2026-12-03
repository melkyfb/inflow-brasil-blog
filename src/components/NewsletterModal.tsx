import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmittedEmail(null);
      setEmail('');
    }, 150);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#060e20]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletterTitle"
      onClick={handleClose}
    >
      <div
        className="flex w-full max-w-[540px] flex-col gap-4 rounded-[20px] border border-[rgba(142,213,255,0.32)] bg-[#171f33] p-7 shadow-[0_22px_48px_-10px_rgba(6,14,32,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[rgba(142,213,255,0.26)] bg-[rgba(56,189,248,0.14)] px-3 py-1 font-body text-[12px] font-semibold leading-4 tracking-[0.02em] text-[#8ed5ff]">
              Boletim Semanal
            </span>
            <h2
              id="newsletterTitle"
              className="mt-2 mb-0 font-display text-[22px] font-bold text-[#dae2fd]"
            >
              Assinar Boletim Inflow Brasil
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(142,213,255,0.12)] bg-[#222a3d] text-[#dae2fd] transition-colors hover:bg-[#2d3449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="m-0 text-[15px] leading-[1.6] text-[#bdc8d1]">
          Receba análises sinóticas, cartas de pressão e alertas de tempestades severas diretamente no seu e-mail toda segunda e quinta-feira.
        </p>

        {submittedEmail ? (
          <div className="flex flex-col gap-4 rounded-[12px] border border-[rgba(142,213,255,0.25)] bg-[#131b2e] p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8ed5ff]" aria-hidden="true" />
              <p className="m-0 text-[15px] leading-[1.55] text-[#8ed5ff]">
                Inscrição confirmada para <strong className="text-[#dae2fd]">{submittedEmail}</strong>. Você receberá o próximo boletim sinótico.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="self-end cursor-pointer rounded-full border border-[rgba(142,213,255,0.25)] bg-[#222a3d] px-4 py-2 text-[13px] font-semibold text-[#dae2fd] transition-colors hover:bg-[#2d3449]"
            >
              Concluir
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com.br"
              aria-label="Seu e-mail"
              className="w-full rounded-[6px] border border-[rgba(142,213,255,0.12)] bg-[#060e20] px-4 py-3 font-body text-[15px] text-[#dae2fd] placeholder:text-[#87929a] focus:outline-2 focus:outline-offset-1 focus:outline-[#8ed5ff]"
            />
            <button
              type="submit"
              className="inflow-cta-gradient inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-[22px] py-[11px] font-body text-[14px] font-semibold leading-5 text-[#060e20] transition-all duration-150 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
            >
              Confirmar Assinatura
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
