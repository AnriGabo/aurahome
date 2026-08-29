import React, { createContext, useState, useCallback, useRef } from 'react';

interface ModalContextValue {
  isOpen: boolean;
  openModal: (trigger?: HTMLElement | null) => void;
  closeModal: () => void;
}

export const ModalContext = createContext<ModalContextValue>({
  isOpen: false,
  openModal: () => undefined,
  closeModal: () => undefined,
});

interface Props {
  children: React.ReactNode;
}

export const ModalProvider: React.FC<Props> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openModal = useCallback((trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? null;
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  return (
    <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};
