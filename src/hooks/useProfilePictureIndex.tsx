import { getProfilePictureIndex } from "@/services/api/service.profile-picture";
import { useQuery } from "@tanstack/react-query"

export default function useProfilePictureIndex(page: number) {
    return useQuery({
        queryKey: ['get-profile-picture-index', page],
        queryFn: async () => await getProfilePictureIndex(page),
        staleTime: 5 * 60 * 1000,
    });
}