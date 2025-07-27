import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalRef.current || !contentRef.current) return;

    const tl = gsap.timeline({ paused: true });
    
    tl.fromTo(modalRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.2 }
    ).fromTo(contentRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3 },
      "-=0.1"
    );

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      tl.play();
    } else {
      document.body.style.overflow = '';
      tl.reverse();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleScroll = (e: React.WheelEvent) => {
    e.stopPropagation();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/20 backdrop-blur-sm p-3 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        ref={contentRef}
        className="relative w-full sm:w-[85%] max-w-3xl h-[85vh] sm:h-[80vh] bg-bg rounded-xl sm:rounded-2xl shadow-xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 z-10 text-text/60 hover:text-text transition-colors bg-bg/80 backdrop-blur-sm rounded-full p-1.5 sm:p-2 shadow-lg"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div 
          className="h-full overflow-y-auto custom-scrollbar overscroll-contain"
          onWheel={handleScroll}
        >
          <div className="p-4 sm:p-6 md:p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal; 