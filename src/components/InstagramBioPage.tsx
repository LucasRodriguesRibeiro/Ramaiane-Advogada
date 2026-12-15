import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Copy, Check, X, Mail, ChevronRight, ChevronLeft } from 'lucide-react';
import { EmergencyContact } from '../types';
import logoImg from '../assets/images/logoadvogada.png';
import bioProfileImg from '../assets/images/bio-profile.png';
import assinaturaImg from '../assets/images/assinatura_transparente.png';

const DOCTOR_EMAIL = 'deyseramaianeadv@gmail.com';
const SECOND_FOLD_SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const ROMAN_FONT = "'Cinzel', 'Cormorant Garamond', Georgia, serif";

interface InstagramBioPageProps {
  contact: EmergencyContact;
  onNavigateHome: () => void;
  onOpenEmergencyModal?: () => void;
  onOpenScheduleModal?: () => void;
  onOpenUrgentModal?: () => void;
  onOpenNucleoModal?: (nucleoId: string) => void;
}

const DiagonalArrowDownRight: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#B5B5B5]"
  >
    <path d="M5 5L19 19" />
    <path d="M19 9.5V19H9.5" />
  </svg>
);

const DiagonalArrowDownLeft: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#B5B5B5]"
  >
    <path d="M19 5L5 19" />
    <path d="M14.5 19H5V9.5" />
  </svg>
);

export const InstagramBioPage: React.FC<InstagramBioPageProps> = ({
  contact,
  onNavigateHome,
}) => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState<0 | 1>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Ramaiane | Advocacia Criminal';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const goToSlide = useCallback((index: 0 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({
      left: index * el.clientWidth,
      behavior: 'smooth',
    });
    setActiveSlide(index);
  }, []);

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIndex = Math.round(el.scrollLeft / el.clientWidth) >= 1 ? 1 : 0;
    if (nextIndex !== activeSlide) {
      setActiveSlide(nextIndex);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEmailModalOpen) {
        if (e.key === 'Escape') {
          setIsEmailModalOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowRight' && activeSlide === 0) {
        goToSlide(1);
      } else if (e.key === 'ArrowLeft' && activeSlide === 1) {
        goToSlide(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEmailModalOpen, activeSlide, goToSlide]);

  useEffect(() => {
    const handleResize = () => {
      const el = sliderRef.current;
      if (!el) return;
      el.scrollTo({
        left: activeSlide * el.clientWidth,
        behavior: 'instant' as ScrollBehavior,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeSlide]);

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
    <main className="relative w-full h-[100dvh] overflow-hidden bg-black text-[#F5F5F5] font-sans-clean selection:bg-white/20 selection:text-white">
      {/* Container Horizontal com Swipe (Deslizar o Dedo) */}
      <div
        ref={sliderRef}
        onScroll={handleSliderScroll}
        className="flex w-full h-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* 1ª Página — Capa e Botões Principais */}
        <section
          aria-label="Página principal da bio"
          className="w-full h-full shrink-0 snap-start snap-always overflow-y-auto no-scrollbar"
        >
          <div className="min-h-full w-full flex flex-col items-center justify-center px-10 sm:px-6 pt-10 pb-14 sm:py-16">
            <div className="w-full max-w-[380px] flex flex-col items-center">
              {/* Monograma Superior */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                aria-label="Ir para o site do escritório"
                className="mb-10 sm:mb-14 flex items-center justify-center hover:opacity-90 transition-opacity duration-200"
              >
                <img
                  src={logoImg}
                  alt="Ramaiane Advocacia Criminal"
                  className="h-[64px] sm:h-[76px] w-auto object-contain brightness-110 select-none"
                />
              </a>

              {/* Foto Circular com Aro Fino Prateado */}
              <div className="w-[200px] h-[200px] sm:w-[232px] sm:h-[232px] rounded-full p-[7px] sm:p-[8px] border border-[#9E9E9E]/75 bg-black flex items-center justify-center">
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <img
                    src={bioProfileImg}
                    alt="Dra. Ramaiane - Advocacia Criminal"
                    className="w-full h-full object-cover select-none"
                  />
                </div>
              </div>

              {/* Assinatura e Especialidade */}
              <header className="mt-3 sm:mt-4 text-center flex flex-col items-center">
                <h1 className="sr-only">Ramaiane</h1>
                <img
                  src={assinaturaImg}
                  alt="Assinatura Ramaiane"
                  className="h-[88px] sm:h-[104px] w-auto object-contain select-none filter invert brightness-200 contrast-125"
                />
                <p className="-mt-1 sm:-mt-1.5 text-[11px] sm:text-[12px] font-light uppercase tracking-[0.26em] text-[#9A9A9A]">
                  ADVOCACIA CRIMINAL
                </p>
              </header>

              {/* Botões em Pilha */}
              <nav
                aria-label="Links principais"
                className="mt-8 sm:mt-10 w-full max-w-[272px] sm:max-w-[304px] flex flex-col gap-3.5 sm:gap-4"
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
          </div>
        </section>

        {/* 2ª Página — Áreas de Atuação, Abrangência e Condução do Caso */}
        <section
          aria-label="Áreas de atuação e metodologia"
          className="w-full h-full shrink-0 snap-start snap-always overflow-y-auto no-scrollbar"
        >
          <div className="min-h-full w-full flex flex-col items-center justify-center px-11 sm:px-6 pt-8 pb-14 sm:py-14">
            <div className="w-full max-w-[360px] flex flex-col items-center text-center">
              {/* Foto Circular Menor com Aro Fino Prateado */}
              <div className="w-[128px] h-[128px] sm:w-[152px] sm:h-[152px] rounded-full p-[5px] sm:p-[6px] border border-[#9E9E9E]/75 bg-black flex items-center justify-center">
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <img
                    src={bioProfileImg}
                    alt="Dra. Ramaiane - Advocacia Criminal"
                    className="w-full h-full object-cover select-none"
                  />
                </div>
              </div>

              {/* Áreas de Atuação */}
              <div className="mt-7 sm:mt-9 flex flex-col items-center">
                <p className="text-[10.5px] sm:text-[11.5px] font-light uppercase tracking-[0.26em] text-[#9A9A9A]">
                  ÁREAS DE ATUAÇÃO
                </p>
                <ul
                  className="mt-3.5 space-y-1 text-[26px] sm:text-[30px] font-normal text-[#F2F2F2] leading-[1.3] tracking-[0.015em]"
                  style={{ fontFamily: SECOND_FOLD_SERIF }}
                >
                  <li>Defesa Criminal</li>
                  <li>Penal Empresarial</li>
                  <li>Penal Médico</li>
                </ul>
              </div>

              {/* Onde Atuo */}
              <div className="mt-8 sm:mt-10 flex flex-col items-center">
                <p className="text-[10.5px] sm:text-[11.5px] font-light uppercase tracking-[0.26em] text-[#9A9A9A]">
                  ONDE ATUO
                </p>
                <p
                  className="mt-3.5 text-[15px] min-[390px]:text-[16.5px] sm:text-[18.5px] font-normal text-[#F2F2F2] whitespace-nowrap tracking-[0.02em]"
                  style={{ fontFamily: SECOND_FOLD_SERIF }}
                >
                  Juazeiro
                  <span className="mx-1.5 sm:mx-2 text-[#6E6E6E] font-sans font-extralight">|</span>
                  Petrolina
                  <span className="mx-1.5 sm:mx-2 text-[#6E6E6E] font-sans font-extralight">|</span>
                  Manaus
                  <span className="mx-1.5 sm:mx-2 text-[#6E6E6E] font-sans font-extralight">|</span>
                  São Paulo
                </p>
                <p className="mt-2 text-[10.5px] sm:text-[11.5px] font-light uppercase tracking-[0.26em] text-[#9A9A9A]">
                  E EM TODO O BRASIL
                </p>
              </div>

              {/* Linha Divisória Horizontal */}
              <div className="w-full max-w-[300px] sm:max-w-[356px] h-px bg-[#686868]/60 my-7 sm:my-10" />

              {/* Como Conduzimos o Seu Caso */}
              <div className="w-full max-w-[304px] sm:max-w-[360px] flex flex-col items-center">
                <h2
                  className="text-[26px] sm:text-[31px] font-normal text-[#F2F2F2] leading-[1.2] tracking-[0.015em]"
                  style={{ fontFamily: SECOND_FOLD_SERIF }}
                >
                  Como conduzimos o seu caso
                </h2>

                {/* Fluxo em Zigue-Zague (I -> II -> III -> IV) */}
                <ol
                  className="mt-6 sm:mt-8 w-full flex flex-col text-left"
                  style={{ fontFamily: SECOND_FOLD_SERIF }}
                >
                  {/* I */}
                  <li className="flex items-baseline gap-2.5 sm:gap-3 self-start">
                    <span
                      className="text-[11px] sm:text-[12.5px] font-normal tracking-[0.12em] text-[#9E9E9E]"
                      style={{ fontFamily: ROMAN_FONT }}
                    >
                      I
                    </span>
                    <span className="text-[19px] sm:text-[22px] font-normal text-[#F2F2F2] tracking-[0.01em]">
                      Diagnóstico jurídico
                    </span>
                  </li>

                  {/* Seta ↘ */}
                  <li aria-hidden="true" className="my-2 sm:my-2.5 pl-[38%]">
                    <DiagonalArrowDownRight />
                  </li>

                  {/* II */}
                  <li className="flex items-baseline gap-2.5 sm:gap-3 pl-[40%] sm:pl-[44%]">
                    <span
                      className="text-[11px] sm:text-[12.5px] font-normal tracking-[0.12em] text-[#9E9E9E]"
                      style={{ fontFamily: ROMAN_FONT }}
                    >
                      II
                    </span>
                    <span className="text-[19px] sm:text-[22px] font-normal text-[#F2F2F2] tracking-[0.01em] whitespace-nowrap">
                      Tese de defesa
                    </span>
                  </li>

                  {/* Seta ↙ */}
                  <li aria-hidden="true" className="my-2 sm:my-2.5 pl-[38%]">
                    <DiagonalArrowDownLeft />
                  </li>

                  {/* III */}
                  <li className="flex items-baseline gap-2.5 sm:gap-3 self-start">
                    <span
                      className="text-[11px] sm:text-[12.5px] font-normal tracking-[0.12em] text-[#9E9E9E]"
                      style={{ fontFamily: ROMAN_FONT }}
                    >
                      III
                    </span>
                    <span className="text-[19px] sm:text-[22px] font-normal text-[#F2F2F2] tracking-[0.01em]">
                      Atuação processual
                    </span>
                  </li>

                  {/* Seta ↘ */}
                  <li aria-hidden="true" className="my-2 sm:my-2.5 pl-[38%]">
                    <DiagonalArrowDownRight />
                  </li>

                  {/* IV */}
                  <li className="flex items-baseline gap-2.5 sm:gap-3 self-end">
                    <span
                      className="text-[11px] sm:text-[12.5px] font-normal tracking-[0.12em] text-[#9E9E9E]"
                      style={{ fontFamily: ROMAN_FONT }}
                    >
                      IV
                    </span>
                    <span className="text-[19px] sm:text-[22px] font-normal text-[#F2F2F2] tracking-[0.01em] whitespace-nowrap">
                      Acompanhamento estratégico
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Pequeno Botão de Seta Lateral — Avançar (Página 1 -> Página 2) */}
      <button
        type="button"
        onClick={() => goToSlide(1)}
        aria-label="Ver áreas de atuação e como conduzimos o caso"
        className={`fixed right-2.5 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#131313]/85 hover:bg-[#1E1E1E] border border-[#787878]/70 hover:border-[#D4D4D4] text-[#E5E5E5] flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-300 cursor-pointer active:scale-95 ${
          activeSlide === 0
            ? 'opacity-100 pointer-events-auto translate-x-0'
            : 'opacity-0 pointer-events-none translate-x-2'
        }`}
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Pequeno Botão de Seta Lateral — Voltar (Página 2 -> Página 1) */}
      <button
        type="button"
        onClick={() => goToSlide(0)}
        aria-label="Voltar para a página inicial da bio"
        className={`fixed left-2.5 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#131313]/85 hover:bg-[#1E1E1E] border border-[#787878]/70 hover:border-[#D4D4D4] text-[#E5E5E5] flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-300 cursor-pointer active:scale-95 ${
          activeSlide === 1
            ? 'opacity-100 pointer-events-auto translate-x-0'
            : 'opacity-0 pointer-events-none -translate-x-2'
        }`}
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Indicador Discreto de Páginas na Base */}
      <div
        aria-label="Navegação entre páginas da bio"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => goToSlide(0)}
          aria-label="Ir para página 1"
          aria-current={activeSlide === 0 ? 'page' : undefined}
          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
            activeSlide === 0
              ? 'w-5 bg-[#E5E5E5]'
              : 'w-1.5 bg-[#525252] hover:bg-[#8E8E8E]'
          }`}
        />
        <button
          type="button"
          onClick={() => goToSlide(1)}
          aria-label="Ir para página 2"
          aria-current={activeSlide === 1 ? 'page' : undefined}
          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
            activeSlide === 1
              ? 'w-5 bg-[#E5E5E5]'
              : 'w-1.5 bg-[#525252] hover:bg-[#8E8E8E]'
          }`}
        />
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
