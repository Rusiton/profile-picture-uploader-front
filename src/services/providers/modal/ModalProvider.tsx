import { useCallback, useState, type ReactNode } from "react";
import { ModalContext, type ModalContent, type ModalOptions } from "./ModalContex";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";

// Modal Provider Component
interface ModalProviderProps {
    children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [content, setContent] = useState<ModalContent>(null);
    const [options, setOptions] = useState<ModalOptions>({});

    const openModal = useCallback((modalContent: ModalContent, modalOptions: ModalOptions = {}) => {
        setContent(modalContent);
        setOptions(modalOptions);
        setIsOpen(true);
    }, []);

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setTimeout(() => {
            setContent(null);
            setOptions({});
        }, 200);
    }, []);

    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-2xl',
        lg: 'max-w-4xl',
        xl: 'max-w-6xl',
    };

    return (
        <ModalContext.Provider value={{ openModal, closeModal, isOpen }}>
            {children}
            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn"
                    onClick={options.closeOnBackdrop !== false ? closeModal : undefined}
                >
                    <Card
                        className={`${sizeClasses[options.size || 'md']} w-full max-h-[90vh] overflow-auto animate-slideIn relative`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {options.showClose !== false && (
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors z-10"
                            >
                                <X size={20} />
                            </button>
                        )}
                        <div className={options.noPadding ? '' : 'p-4'}>
                            {typeof content === 'function' ? content({ closeModal }) : content}
                        </div>
                    </Card>
                </div>
            )}
        </ModalContext.Provider>
    );
};