import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { fetchMemberVehicles, postMemberVehicle, updateMemberVehicleFavorite, fetchMemberVehicleDetil, postOilChangeHistory, MemberVehicleDetilResponse, CreateOilChangeHistoryParams } from "../services/vehicle.service";
import { MemberVehicle } from "store/useMemberVehicleStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiResponse, PagingResponse } from "../types/common";

export const useMemberVehicles = (memberIdx: number, pageSize: number = 3) => {
  return useInfiniteQuery<ApiResponse<PagingResponse>, Error>({
    queryKey: ["memberVehicles", memberIdx],
    initialPageParam: 1,

    queryFn: ({ pageParam = 1 }) =>
      fetchMemberVehicles(memberIdx, { sPage: pageParam as number, pageSize }),

    getNextPageParam: (lastPage) => {
      return lastPage.result.hasNextPage ? lastPage.result.sPage + 1 : undefined;
    },
  });
};

export const useCreateMemberVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: MemberVehicle) => postMemberVehicle(payload),
    onSuccess: () => {
      alert("차량정보가 등록되었습니다.");
      queryClient.invalidateQueries({ queryKey: ["memberVehicles"] });
    },
    onError: (error, variables, context) => {
      console.log("등록시 에러가 발생되었습니다. {}", error);
    },
    onSettled: (data, error, variables, context) => {
      console.log('Mutation settled (success or failure)');
    },
  });
};

export interface FavoritePayload {
  id: number;
  isFavorite: boolean;
}
export const useUpdateMemberVehicleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: FavoritePayload) => updateMemberVehicleFavorite(payload),
    onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["memberVehicles"] });
      },
      onError: (error, variables, context) => {
          console.log("등록시 에러가 발생되었습니다. {}", error);
      },
      onSettled: (data, error, variables, context) => {
      console.log('Mutation settled (success or failure)');
      },
  });
};

export const useOilChangeHistory = (vehicleId: number, memberVehicleId: number) => {
  return useQuery<MemberVehicleDetilResponse>({
    queryKey: [`vehicleManages_${memberVehicleId}`],
    queryFn: async () => {
              return fetchMemberVehicleDetil(vehicleId, memberVehicleId);
    },
    staleTime: Infinity,       // 영원히 fresh → 새로고침해도 refetch 안 함
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};

export const useCreateOilChangeHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateOilChangeHistoryParams) => postOilChangeHistory(payload),
    onSuccess: (data) => {
            alert("기록이 등록 되었습니다.");
            const id: number = data.memberVehicleId as number;
            queryClient.invalidateQueries({ queryKey : [`vehicleManages_${id}`] });
        },
        onError: (error, variables, context) => {
            console.log("등록시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
        console.log('Mutation settled (success or failure)');
        },
  });
}