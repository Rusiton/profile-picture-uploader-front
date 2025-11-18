import { uploadProfilePicture } from "@/services/api/service.profile-picture";
import type { ProfilePictureType } from "@/types/types.profilePicture";
import { useMutation } from "@tanstack/react-query";

interface UseProfilePictureUpdateOptions {
    onSuccess?: (data: ProfilePictureType) => void;
    onError?: (error: Error) => void;
}

const useProfilePictureUpdate = (options?: UseProfilePictureUpdateOptions) => {
    return useMutation({
        mutationFn: async (picture: File) => await uploadProfilePicture(picture),
        onSuccess: (data) => options?.onSuccess?.(data),
        onError: (error) => options?.onError?.(error),
    });
}

export default useProfilePictureUpdate;