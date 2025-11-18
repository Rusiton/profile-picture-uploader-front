import { fetchProfilePictureAsFile, uploadProfilePicture } from "@/services/api/service.profile-picture";
import type { FetchAsFileParams } from "@/types/types.profilePicture";
import { useMutation } from "@tanstack/react-query"

interface WearOptions {
    onSuccess?: () => void;
    onError?: (error: Error) => void;
}

export const useWearPicture = (options?: WearOptions) => {
    return useMutation({
        mutationFn: async ({url, filename}: FetchAsFileParams) => {
            const picture = await fetchProfilePictureAsFile({ url: url, filename: filename });
            return uploadProfilePicture(picture);
        },
        onSuccess: () => options?.onSuccess?.(),
        onError: (error: Error) => options?.onError?.(error),
    })
}