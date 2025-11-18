import { resetPassword } from "@/services/api/service.auth";
import type { PasswordResetFormType } from "@/types/types.auth";
import { useMutation } from "@tanstack/react-query";

interface PasswordResetOptions {
    onSuccess?: () => void;
    onError?: (error: Error) => void;
}

export default function usePasswordReset(options?: PasswordResetOptions) {
    return useMutation({
        mutationFn: async (form: PasswordResetFormType) => await resetPassword(form),
        onSuccess: () => options?.onSuccess?.(),
        onError: (error: Error) => options?.onError?.(error),
    })
}