import { AppContext, type AppContextType } from "@/services/providers/context/AppContext";
import { useContext } from "react";

export default function useAppContext() {
    const context = useContext<AppContextType | undefined>(AppContext)

    if (!context) {
        throw new Error('useAppContext must be used within an AppContextProvider')
    }

    return context;
}