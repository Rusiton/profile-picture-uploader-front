import type { UserType } from "@/types/types.user";
import { createContext } from "react";

export interface AppContextType {
    user: UserType | null | undefined;
    setUser: React.Dispatch<React.SetStateAction<UserType | null | undefined>>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);