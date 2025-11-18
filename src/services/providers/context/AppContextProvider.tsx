import { AppContext, type AppContextType } from "./AppContext";
import { useState, type ReactNode } from "react";
import type { UserType } from "@/types/types.user";

interface ProviderProps {
    children: ReactNode;
}

export default function AppContextProvider({ children }: ProviderProps) {
    const [user, setUser] = useState<UserType | null | undefined>(null);

    const contextValue: AppContextType = {
        user, setUser,
    };

    return (
        <AppContext.Provider value={contextValue}>
            { children }
        </AppContext.Provider>
    )
}