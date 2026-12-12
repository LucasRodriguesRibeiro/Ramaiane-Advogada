import React, { useState, useEffect } from 'react';
import { Copy, Check, X, Mail } from 'lucide-react';
import { EmergencyContact } from '../types';
import logoImg from '../assets/images/logoadvogada.png';
import bioProfileImg from '../assets/images/bio-profile.png';

const DOCTOR_EMAIL = 'deyseramaianeadv@gmail.com';

interface InstagramBioPageProps {
  contact: EmergencyContact;
  onNavigateHome: () => void;
  onOpenEmergencyModal?: () => void;
  onOpenScheduleModal?: () => void;
  onOpenUrgentModal?: () => void;
  onOpenNucleoModal?: (nucleoId: string) => void;
}

export const InstagramBioPage: React.FC<InstagramBioPageProps> = ({
  contact,
  onNavigateHome,
}) => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    document.title = 'Ramaiane | Advocacia Criminal';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!isEmailModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEmailModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEmailModalOpen]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(DOCTOR_EMAIL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = DOCTOR_EMAIL;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = DOCTOR_EMAIL;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    }
  };

  const waFaleComigoUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    'Olá, Dra. Ramaiane! Gostaria de falar com você.'
  )}`;

  const emailUrl = `mailto:${DOCTOR_EMAIL}?subject=${encodeURIComponent(
    'Atendimento Jurídico - Advocacia Criminal'
  )}`;

  const buttonClassName =
    'w-full h-[46px] sm:h-[50px] rounded-full bg-[#131313] hover:bg-[#1E1E1E] active:scale-[0.985] border border-[#787878]/85 hover:border-[#D4D4D4] text-[#F5F5F5] text-[12px] sm:text-[13px] font-normal uppercase tracking-[0.12em] flex items-center justify-center transition-all duration-200 cursor-pointer';

  return (
    <main className="min-h-screen w-full bg-black text-[#F5F5F5] flex flex-col items-center justify-center px-6 py-12 sm:py-16 font-sans-clean selection:bg-white/20 selection:text-white">
      <div className="w-full max-w-[380px] flex flex-col items-center">
        {/* Monograma Superior */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          aria-label="Ir para o site do escritório"
          className="mb-12 sm:mb-14 flex items-center justify-center hover:opacity-90 transition-opacity duration-200"
        >
          <img
            src={logoImg}
            alt="Ramaiane Advocacia Criminal"
            className="h-[68px] sm:h-[76px] w-auto object-contain brightness-110 select-none"
          />
        </a>

        {/* Foto Circular com Aro Fino Prateado */}
        <div className="w-[210px] h-[210px] sm:w-[232px] sm:h-[232px] rounded-full p-[7px] sm:p-[8px] border border-[#9E9E9E]/75 bg-black flex items-center justify-center">
          <div className="w-full h-full rounded-full overflow-hidden bg-white">
            <img
              src={bioProfileImg}
              alt="Dra. Ramaiane - Advocacia Criminal"
              className="w-full h-full object-cover scale-[1.03] select-none"
            />
          </div>
        </div>

        {/* Nome e Especialidade */}
        <header className="mt-7 sm:mt-8 text-center flex flex-col items-center">
          <h1
            className="text-[38px] sm:text-[42px] font-normal text-[#F5F5F5] leading-[1.1] tracking-[0.015em]"
            style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif" }}
          >
            Ramaiane
          </h1>
          <p className="mt-2 text-[11px] sm:text-[12px] font-light uppercase tracking-[0.26em] text-[#9A9A9A]">
            ADVOCACIA CRIMINAL
          </p>
        </header>

        {/* Botões em Pilha */}
        <nav
          aria-label="Links principais"
          className="mt-9 sm:mt-10 w-full max-w-[280px] sm:max-w-[304px] flex flex-col gap-3.5 sm:gap-4"
        >
          <a
            href={waFaleComigoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName}
          >
            FALE COMIGO
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className={buttonClassName}
          >
            SITE DO ESCRITÓRIO
          </a>

          <button
            type="button"
            onClick={() => {
              setEmailCopied(false);
              setIsEmailModalOpen(true);
            }}
            className={buttonClassName}
          >
            ATENDIMENTO POR E-MAIL
          </button>
        </nav>
      </div>

      {/* Modal de E-mail para Copiar */}
      {isEmailModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          onClick={() => setIsEmailModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-6 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] rounded-2xl bg-[#0E0E0E] border border-[#787878]/60 p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsEmailModalOpen(false)}
              aria-label="Fechar"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center text-[#9A9A9A] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto mb-3 w-10 h-10 rounded-full bg-[#181818] border border-[#787878]/50 flex items-center justify-center text-[#E5E5E5]">
              <Mail className="w-4 h-4" />
            </div>

            <h2
              id="email-modal-title"
              className="text-[11px] font-light uppercase tracking-[0.22em] text-[#9A9A9A]"
            >
              ATENDIMENTO POR E-MAIL
            </h2>

            <div className="mt-4 rounded-xl bg-black border border-[#3A3A3A] px-3.5 py-3 select-all">
              <p className="text-[13px] sm:text-[14px] text-[#F5F5F5] tracking-wide break-all">
                {DOCTOR_EMAIL}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-4 w-full h-[44px] rounded-full bg-[#F5F5F5] hover:bg-white active:scale-[0.985] text-black text-[12px] font-medium uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>E-MAIL COPIADO!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>COPIAR E-MAIL</span>
                </>
              )}
            </button>

            <a
              href={emailUrl}
              className="mt-3.5 inline-block text-[11px] text-[#9A9A9A] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors"
            >
              Abrir aplicativo de e-mail
            </a>
          </div>
        </div>
      )}
    </main>
  );
};
