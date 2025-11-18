import { sendPasswordResetEmail } from "@/services/api/service.auth";
import { useMutation } from "@tanstack/react-query";

export default function useSendPasswordResetEmail() {
    return useMutation({
        mutationFn: async (email: string) => await sendPasswordResetEmail(email),
    })
}