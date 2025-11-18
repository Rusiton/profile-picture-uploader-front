import useAppContext from "./useAppContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/services/api/service.auth";

export default function useNoNavigationLogout() {
    const { setUser } = useAppContext();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => await logout(),
        onSuccess: () => {
            setUser(null);
            localStorage.removeItem('accessToken');
            queryClient.clear();
            window.location.pathname = '/login';
        },
    });

}