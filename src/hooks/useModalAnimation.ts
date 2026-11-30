import { useState, useEffect, useRef, useCallback } from 'react';

interface UseModalAnimationOptions {
  isOpen: boolean;
  onClose: () => void;
  duration?: number; // exit animation duration in ms (default 190ms)
}

export function useModalAnimation({
  isOpen,
  onClose,
  duration = 190,
}: UseModalAnimationOptions) {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const closingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // React to external isOpen changes
  useEffect(() => {
    if (isOpen) {
      if (closingTimerRef.current) {
        clearTimeout(closingTimerRef.current);
        closingTimerRef.current = null;
      }
      setIsClosing(false);
      setIsRendered(true);
    } else {
      // If external isOpen switched to false while rendered and not already closing
      setIsRendered((currentRendered) => {
        if (currentRendered) {
          setIsClosing(true);
          if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
          closingTimerRef.current = setTimeout(() => {
            setIsRendered(false);
            setIsClosing(false);
            closingTimerRef.current = null;
          }, duration);
        }
        return currentRendered;
      });
    }
  }, [isOpen, duration]);

  // Clean up timer on unmount ONLY
  useEffect(() => {
    return () => {
      if (closingTimerRef.current) {
        clearTimeout(closingTimerRef.current);
      }
    };
  }, []);

  // Internal trigger (X button, backdrop click, Escape key)
  const triggerClose = useCallback(() => {
    setIsClosing((alreadyClosing) => {
      if (alreadyClosing) return true;
      if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
      closingTimerRef.current = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
        closingTimerRef.current = null;
        onCloseRef.current();
      }, duration);
      return true;
    });
  }, [duration]);

  // ESC key handler
  useEffect(() => {
    if (!isOpen || isClosing) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isClosing, triggerClose]);

  return {
    isRendered,
    isVisible: !isClosing,
    isClosing,
    triggerClose,
    backdropClasses: `fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#03060f]/85 backdrop-blur-md overflow-y-auto ${
      isClosing ? 'modal-backdrop-exit pointer-events-none' : 'modal-backdrop-enter'
    }`,
    cardClasses: `${
      isClosing ? 'modal-card-exit' : 'modal-card-enter'
    }`,
  };
}
