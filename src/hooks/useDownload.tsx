import { downloadProfilePicture } from "@/services/api/service.profile-picture";
import { useMutation } from "@tanstack/react-query";

interface DownloadOptions {
    onSuccess?: () => void;
    onError?: (error: Error) => void;
}

export const useDownload = (options?: DownloadOptions) => {
    return useMutation({
        mutationFn: downloadProfilePicture,
        onSuccess: () => options?.onSuccess?.(),
        onError: (error: Error) => options?.onError?.(error),
    })
}