import { sendVerificationEmail } from "@/services/api/service.auth";
import { useMutation } from "@tanstack/react-query";

export default function useSendVerificationEmail() {
    return useMutation({
        mutationFn: async () => await sendVerificationEmail(),
    });
}