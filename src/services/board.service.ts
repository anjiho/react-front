import { ApiResponse, IdResponse, PagingResponse, TimeCreate } from "types/common";
import api from "../api";
import { Board } from "store/useBoardStore";

export interface BoardsParams {
    sPage: number;
    pageSize: number;
    type: string;
    value: string;
};

export const fetchBoards = async (params: BoardsParams) : Promise<ApiResponse<PagingResponse>> => {
    const res = await api.get(`/api/board`, {params});
    return res.data as ApiResponse<PagingResponse>;
};

export interface PostBoardParams {
    data: FormData;
};

export const postBoard = async (formData: FormData) : Promise<ApiResponse<IdResponse>> => {
    const res = await api.post(`/api/board`, formData);
    return res.data;
};

export interface BoardDetailResponse extends TimeCreate {
    id: number;
    title: string;
    contents: string;
    memberName: string;
    memberIdx: number;
};

export const fetchBoardById = async (boardId: number) : Promise<ApiResponse<BoardDetailResponse>> => {
    const res = await api.get(`/api/board/${boardId}`);
    return res.data as ApiResponse<BoardDetailResponse>;
}

export interface PutBoardParams {
    boardId: number;
    title: string;
    contents: string;
};

export const putBoard = async (params: Board) : Promise<ApiResponse<IdResponse>> => {
    const res = await api.put(`/api/board/${params.id}`, params);
    return res.data as ApiResponse<IdResponse>;
};

