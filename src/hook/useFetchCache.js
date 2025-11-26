import { useQuery } from "@tanstack/react-query";
import api from "../api";

export const useFetchCache = (key, url) =>  {
    return useQuery ({
        queryKey: [key],
        queryFn: async () => {
            const res = await api.get(url);
            return res.data.result;   // 이 구조에 맞게 변경
        },
        staleTime: Infinity,       // 영원히 fresh → 새로고침해도 refetch 안 함
        cacheTime: Infinity,       // 캐시도 무한 유지
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });
}

export default useFetchCache;