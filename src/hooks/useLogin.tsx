import useAppContext from "./useAppContext";
import { useMutation } from "@tanstack/react-query";
import { login } from "@/services/api/service.auth";
import { useNavigate } from "react-router-dom";

import type { LoginFormType } from "@/types/types.auth";

export default function useLogin() {
    const { setUser } = useAppContext();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (credentials: LoginFormType) => await login(credentials),
        onSuccess: ({ data }) => {
            setUser(data?.user ? data.user : null);
            localStorage.setItem('accessToken', data?.accessToken ? data.accessToken : '');
            navigate('/upload');
        },
    });
};