import api from "../api";
import { ApiResponse } from "../types/common";

export interface CommonResponse<T> {
    data: T;
}
 export interface Common {
    key: string;
    value: string;
}

export const fetchCommons = async (searchType: string) 
            : Promise<ApiResponse<Common[]>> => {
    const res = await api.get(`/api/common/${searchType}`);
    return res.data as ApiResponse<Common[]>;
}