import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchCommons, Common, CommonResponse } from "../services/selectbox.service";
import { ApiResponse } from "../types/common";

export const useVehicleSelectbox = (queryKey: string, searchType: string) => {
    return useQuery<ApiResponse<Common[]>> ({
        queryKey: [queryKey],
        queryFn: async () => {
            return fetchCommons(searchType);
        },
        staleTime: Infinity,       // 영원히 fresh → 새로고침해도 refetch 안 함
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });
}