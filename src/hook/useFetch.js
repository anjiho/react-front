import { useQuery } from "@tanstack/react-query";
import api from "../api";

export const useFetch = (key, url, params = {}) => {
    return useQuery ({
        queryKey: [key, params],
        queryFn: async () => {
            const res = await api.get(url, { params });
            return res.data.result;   // 이 구조에 맞게 변경
        },
    });
}
export default useFetch;