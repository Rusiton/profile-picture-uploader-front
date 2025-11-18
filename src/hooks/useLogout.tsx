import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAppContext from "./useAppContext";
import { logout } from "@/services/api/service.auth";
import { useNavigate } from "react-router-dom";

export default function useLogout() {
    const { setUser } = useAppContext();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async () => await logout(),
        onSuccess: () => {
            setUser(null);
            localStorage.removeItem('accessToken');
            queryClient.clear();
            navigate('/login');
        },
    });

}