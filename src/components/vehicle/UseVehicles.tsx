import React from "react";
import { FavoriteStar } from "../buttons/FavoriteStar";

import { useMemberVehicles, useUpdateMemberVehicleFavorite } from "../../hook/useMemberVehicle";
import useMemberVehicleStore from "store/useMemberVehicleStore";
import { useNavigate } from "react-router-dom";


export interface UseVehiclesProps {
    memberIdx: number;
};

export const UseVehicles = ({memberIdx} : UseVehiclesProps) => {

    const updateFavoriteMutioation = useUpdateMemberVehicleFavorite();

    const { updateMemberVehicle } = useMemberVehicleStore();

    const navigate = useNavigate();

    //회원 차량 목록 
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,   // 에러 상태 추가
        error      // 에러 객체 추가
    } = useMemberVehicles(memberIdx);

    // 1. 에러 확인
    if (isError) {
        console.error("Query Error:", error);
        return <p>데이터를 불러오는 중 오류가 발생했습니다.</p>;
    }

    if (isLoading) return <p>로딩중...</p>;

    // 2. 데이터 유무 확인 및 병합
    // data가 없거나 pages가 없을 경우를 대비해 안전하게 병합
    const allVehicles = data?.pages ? data.pages.flatMap((page) => page?.result.list || []) : [];

    // 3. 데이터가 0개일 때 처리
    if (allVehicles.length === 0) {
        return <p>등록된 차량이 없습니다.</p>;
    } 

    const toggleFavoriteHandle = (vehicleId: number, isFavorite: boolean) => {

        if (isFavorite === true) {
            isFavorite = false;
        } else {
            isFavorite = true
        }
        updateFavoriteMutioation.mutate({
            id: vehicleId,
            isFavorite: isFavorite
        });
    };

    const goManage = (memberVehicleId: number, vehicleId: number) => {
        updateMemberVehicle({
            id : memberVehicleId,
            vehicleId : vehicleId
        });
        // console.log(memberVehicle);
        navigate(`/vehicle/manage`);
    }

    return (
        <div className="col-md-6">
            <h3 className="mb-3">내차 목록</h3>
            {
                
                allVehicles.map((vehicle) => (
                    <div key={vehicle.id} data-vehicleid={vehicle.id} data-carid={vehicle.vehicleId} className="card mb-4 shadow" style={{ borderRadius: "14px", overflow: "hidden" }} >
                        
                        {/* 즐겨찾기 '별' */}
                        <FavoriteStar 
                            toggleHandle={()=> toggleFavoriteHandle(vehicle.id, vehicle.isFavorite)} 
                            id={vehicle.id}
                            isFavorite={vehicle.isFavorite}
                        />

                        <div className="card-body" style={{ background: "linear-gradient(135deg, #fafafa, #f0f0f5)" }} onClick={()=> goManage(vehicle.id, vehicle.vehicleId)}>
                            {/* 차량명(메인 타이틀) */}
                            <h5 className="w-bold mb-1">
                                {vehicle.vehicleYear}년식 {vehicle.companyName} {vehicle.vehicleName}
                            </h5>
                            
                            <div className="text-secondary mb-3" style={{ fontSize: "0.9rem" }}>
                                {vehicle.typeName} · {vehicle.vehicleSegment}세그먼트
                            </div>

                            {/* 정보 구역 */}
                            <div className="d-flex flex-column gap-2">

                                {/* 항목 */}
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-secondary">구동방식</span>
                                    <span className="fw-semibold">{vehicle.wheelName}</span>
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-secondary">연료방식</span>
                                    <span className="fw-semibold">{vehicle.fuelName}</span>
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-secondary">누적 키로수</span>
                                    <span className="fw-semibold">{vehicle.vehicleMileage.toLocaleString()}KM</span>
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-secondary">출고일</span>
                                    <span className="fw-semibold">{vehicle.vehicleDeliveryDay}</span>
                                </div>

                            </div>
                        </div>
                    </div>
                ))
            }
            
            {hasNextPage && (
                <div className="text-center mt-2">
                    <button className="btn btn-outline-primary btn-sm" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
                        {isFetchingNextPage ? "불러오는 중…" : "더보기"}
                    </button>
                </div>
            )}
            {!hasNextPage && <p>모든 데이터를 불러왔습니다</p>}
        </div>
    );
};