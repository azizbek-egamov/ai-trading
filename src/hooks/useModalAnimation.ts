import { useState, useEffect, useRef, useCallback } from 'react';

interface UseModalAnimationOptions {
  isOpen: boolean;
  onClose: () => void;
  duration?: number; // millisekundlarda, standart 220ms
}

export function useModalAnimation({
  isOpen,
  onClose,
  duration = 220,
}: UseModalAnimationOptions) {
  // DOMda mavjudligini boshqarish
  const [isRendered, setIsRendered] = useState(isOpen);
  // Animatsiya holatini boshqarish (CSS transition uchun)
  const [isVisible, setIsVisible] = useState(false);
  const closingTimeoutRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      if (closingTimeoutRef.current) clearTimeout(closingTimeoutRef.current);
      setIsRendered(true);
      // DOM to'liq joylashgach transitionni yoqish
      const animFrame = requestAnimationFrame(() => {
        setIsVisible(true);
      });
      return () => cancelAnimationFrame(animFrame);
    } else {
      // Tashqaridan isOpen = false bo'lganda ham chiqish animatsiyasini ijro etish
      setIsVisible(false);
      closingTimeoutRef.current = setTimeout(() => {
        setIsRendered(false);
      }, duration);
      return () => {
        if (closingTimeoutRef.current) clearTimeout(closingTimeoutRef.current);
      };
    }
  }, [isOpen, duration]);

  // Foydalanuvchi tugma yoki ESC orqali modalni yopganda chaqiriladi
  const triggerClose = useCallback(() => {
    setIsVisible(false);
    if (closingTimeoutRef.current) clearTimeout(closingTimeoutRef.current);
    closingTimeoutRef.current = setTimeout(() => {
      setIsRendered(false);
      onClose();
    }, duration);
  }, [onClose, duration]);

  // ESC tugmasi bosilganda silliq yopish
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, triggerClose]);

  return {
    isRendered,
    isVisible,
    triggerClose,
    // Backdrop uchun silliq fade-in va fade-out klasslari
    backdropClasses: `fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-200 ease-out ${
      isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
    }`,
    // Modal card uchun silliq scale, translateY va opacity klasslari
    cardClasses: `transform transition-all duration-200 ease-out ${
      isVisible
        ? 'opacity-100 scale-100 translate-y-0'
        : 'opacity-0 scale-95 translate-y-3'
    }`,
  };
}
