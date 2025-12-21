import { OilChangeHistory } from "store/useOilChangeHistoryStore";
import api from "../api";
import { MemberVehicle } from "store/useMemberVehicleStore";
import { ApiResponse, PagingResponse } from "../types/common";

export interface MemberVehicleParams {
    sPage: number;
    pageSize: number;
};

export interface MemberVehicleResponse {
    list: any[];
    totalCount: number;
    hasNextPage: boolean;
    sPage: number;
};

//회원의 등록된 차량 목록 가져오기
export const fetchMemberVehicles = async(memberIdx: number, params: MemberVehicleParams) : Promise<ApiResponse<PagingResponse>> => {
    const res = await api.get(`/api/member/vehicles/${memberIdx}`, { params });
    const resData = res.data as ApiResponse<PagingResponse>;
    return resData;
};

export interface Vehicle {
    vehicleCompanyId: number;
    vehicleName: string;
    vehicleType: string;
    vehicleFuelType: string;
    vehicleWheelType: string;
    vehicleSegment: string;
}

//조건의 검색된 차량 가져오기
export const fetchVehicles = async(companyId: number, vehicleType: string, vehicleFuelType: string, vehicleWheelType: string)
                : Promise<Vehicle[]> => {
    const res = await api.get(`/api/vehicle/company/${companyId}/type/${vehicleType}/fuel/${vehicleFuelType}/wheel/${vehicleWheelType}`);
    return res.data.result;
};

export interface MemberVehicleSaveResponse {
    id: number
};

export const postMemberVehicle = async (params: MemberVehicle) : Promise<MemberVehicleSaveResponse> => {
    const res = await api.post(`/api/member/vehicle`, params);
    return res.data.result as MemberVehicleSaveResponse;
}

export interface FavoriteParams {
    id: number;
    isFavorite: boolean;
};

export const updateMemberVehicleFavorite = async (params: FavoriteParams) : Promise<MemberVehicleSaveResponse> => {
    const res = await api.put(`/api/member/vehicle/favorite/${params.id}`, params);
    return res.data.result as MemberVehicleSaveResponse;
}

export interface MemberVehicleDetilResponse {
    vehicleInfo: any;
    engineOilChanges: OilChangeHistory[];
    brakeOilChanges: OilChangeHistory[];
    ignitionCoilChanges: OilChangeHistory[];
    totalMileage: number;
}

export const fetchMemberVehicleDetil= async (vehicleId: number, memberVehicleId: number) 
                : Promise<MemberVehicleDetilResponse> => {
    const res = await api.get(`/api/member/vehicle/manage?vehicleId=${vehicleId}&memberVehicleId=${memberVehicleId}`);

    console.log("res.data.result {}", res.data.result);
    return res.data.result as MemberVehicleDetilResponse;
};

export interface CreateOilChangeHistoryParams {
    vehicleId: number;
    memberVehicleId: number;
    vehicleMileage: number;
    oilType: string;
};

export interface CreateOilChangeHistoryResponse {
    memberVehicleId: number;
}

export const postOilChangeHistory = async (params: CreateOilChangeHistoryParams) 
                : Promise<CreateOilChangeHistoryResponse> => {
    const res = await api.post(`/api/member/vehicle/oil-history`, params);
    return res.data.result as CreateOilChangeHistoryResponse;
};


