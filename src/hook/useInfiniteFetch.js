import { useInfiniteQuery } from "@tanstack/react-query";
import api from "../api";

export const useInfiniteFetch = (key, url, params = {}) => {
    return useInfiniteQuery({
        queryKey: [key, params],
        queryFn: async ({ pageParam = 1 }) => {
            const res = await api.get(url, {
                params: {
                    ...params,
                    sPage: pageParam,   // 서버 페이지 번호
                },
            });
            return {
                list: res.data.result.list || [],
                nextPage: res.data.result.hasNextPage,  // 다음 페이지 있는지 여부
                totalCount: res.data.result.totalCount,
            };
        },
        // 다음 페이지 번호 반환
        getNextPageParam: (lastPage, pages) => {
            return lastPage.nextPage ? pages.length + 1 : undefined;
        },
        initialPageParam: 1,
    });
};

export default useInfiniteFetch;
