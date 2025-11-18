import { createContext, type ReactNode } from 'react';

// Types
export interface ModalOptions {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    closeOnBackdrop?: boolean;
    showClose?: boolean;
    noPadding?: boolean;
}

export type ModalContent = ReactNode | ((props: { closeModal: () => void }) => ReactNode);

export interface ModalContextType {
    openModal: (content: ModalContent, options?: ModalOptions) => void;
    closeModal: () => void;
    isOpen: boolean;
}

// Create the Modal Context
export const ModalContext = createContext<ModalContextType | null>(null);