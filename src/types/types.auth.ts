import type { UserType } from "./types.user";

export interface RegisterFormType {
    email: string,
    password: string,
    password_confirmation: string,
};

export interface RegisterResponse {
    user: UserType,
    accessToken: 'string',
};


export interface LoginFormType {
    email: string,
    password: string,
};

export interface LoginResponse {
    user: UserType,
    accessToken: 'string',
};


export interface PasswordResetFormType {
    token: string,
    email: string,
    password: string,
    password_confirmation: string,
};