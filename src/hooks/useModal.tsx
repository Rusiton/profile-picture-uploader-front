import { ModalContext, type ModalContextType } from "@/services/providers/modal/ModalContex";
import { useContext } from "react";

// Custom hook to use the modal
export const useModal = (): ModalContextType => {
    const context = useContext(ModalContext);
    
    if (!context) throw new Error('useModal must be used within ModalProvider');

    return context;
};