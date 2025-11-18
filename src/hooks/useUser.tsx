import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/services/api/service.user";
import useAppContext from "./useAppContext";

export default function useUser() {
    const { setUser } = useAppContext();

    return useQuery({
        queryKey: ['get-user', 'current'],
        queryFn: async () => {
            const data = await getUser();
            setUser(data.data.user);
            return data;
        },
        enabled: !!localStorage.getItem('accessToken'), // Only enabled if the access token exists.
        retry: false, // Prevents retries on unauthorization.
        staleTime: Infinity,
    });
}