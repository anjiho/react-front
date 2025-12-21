import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiResponse, PagingResponse } from "../types/common";
import { BoardDetailResponse, fetchBoardById, fetchBoards, postBoard, putBoard } from "../services/board.service";
import { Board } from "store/useBoardStore";


export const useBoards = ( sPage: number, type: string, value: string, pageSize: number = 5 ) => {
    return useInfiniteQuery<ApiResponse<PagingResponse>, Error>({
        queryKey: ["boards", sPage, type, value],
        initialPageParam: 1,
        queryFn: () => fetchBoards(
            {
                sPage: sPage === 1 ? value? 1 : sPage : sPage,
                pageSize,
                type,
                value
            }
        ),
        getNextPageParam: (lastPage) => {
            return lastPage.result.hasNextPage ? lastPage.result.sPage + 1 : undefined;
        },
    });
};

export const useCreateBoard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (formData: FormData) => postBoard(formData),
        onSuccess: () => {
            alert("내용이 등록되었습니다.");
            queryClient.invalidateQueries({ queryKey: ["boards", 1, "", ""] });
        },
        onError: (error, variables, context) => {
            console.log("등록시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
            console.log('Mutation settled (success or failure)');
        },
    });
};

export const useBoardDetail = (boardId: number) => {
    return useQuery<ApiResponse<BoardDetailResponse>>({
        queryKey: [`boardDetail_${boardId}`],
        queryFn: async () => {
            return fetchBoardById(boardId);
        },
        // staleTime: Infinity,       // 영원히 fresh → 새로고침해도 refetch 안 함
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });
};

export const usePutBoard = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (params: Board) => putBoard(params),
        onSuccess: (data) => {
            alert("내용이 등록되었습니다.");
            queryClient.invalidateQueries({ queryKey: [`boardDetail_${data.result.id}`], });
        },
        onError: (error, variables, context) => {
            console.log("수정시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
            console.log('Mutation settled (success or failure)');
        },
    });
};