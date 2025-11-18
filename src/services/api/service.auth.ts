import apiConfig from "@/config/api";
import api from "./service.api";

import type { LoginFormType, LoginResponse, PasswordResetFormType, RegisterFormType, RegisterResponse } from "@/types/types.auth";
import type { ApiResponse } from "@/types/types.api";

const API_VERSION = apiConfig.version;

export const register = async (form: RegisterFormType): Promise<ApiResponse<RegisterResponse>> => {
    const { data } = await api.post<ApiResponse<RegisterResponse>>(`/${API_VERSION}/auth/register`, form);
    return data;
};


export const sendVerificationEmail = async (): Promise<ApiResponse<null>> => {
    const { data } = await api.post<ApiResponse<null>>(`/${API_VERSION}/auth/email/verification-notification`);
    return data;
}


export const login = async (form: LoginFormType): Promise<ApiResponse<LoginResponse>>  => {
    const { data } = await api.post<ApiResponse<LoginResponse>>(`/${API_VERSION}/auth/login`, form);
    return data;
};


export const sendPasswordResetEmail = async (email: string): Promise<ApiResponse<null>> => {
    const { data } = await api.post<ApiResponse<null>>(`/${API_VERSION}/auth/send-reset-password`,
        { email: email }
    );

    return data;
}

export const resetPassword = async(form: PasswordResetFormType): Promise<ApiResponse<null>> => {
    const { data } = await api.post<ApiResponse<null>>(`/${API_VERSION}/auth/reset-password`, form);
    return data;
}


export const logout = async (): Promise<ApiResponse<null>> => {
    const { data } = await api.delete<ApiResponse<null>>(`/${API_VERSION}/auth/logout`);
    return data;
};