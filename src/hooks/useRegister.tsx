import { useMutation } from "@tanstack/react-query";
import useAppContext from "./useAppContext";
import type { RegisterFormType } from "@/types/types.auth";
import { register } from "@/services/api/service.auth";
import { useNavigate } from "react-router-dom";

export default function useRegister() {
    const { setUser } = useAppContext();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (credentials: RegisterFormType) => await register(credentials),
        onSuccess: ({ data }) => {
            setUser(data?.user ? data.user : null);
            localStorage.setItem('accessToken', data?.accessToken ? data.accessToken : '');
            navigate('/upload');
        },
    });
};