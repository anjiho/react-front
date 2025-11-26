import React, {useEffect, useState} from "react";
import { VehicleCommonSelectbox, YearSelectbox } from "../components/VehicleSelectboxs";
import useVehicleStore from "../store/useVehicleStore";
import useMemberVehicleStore from "../store/useMemberVehicleStore";
import useMemberStore from "../store/useMemberStore";
import api from "../api";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Form from "react-bootstrap/Form";
import "../components/css/day.css";
import { da, id, ko, tr } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import useInput from "../hook/customHook";
import useFetch from "../hook/useFetch";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useInfiniteFetch from "../hook/useInfiniteFetch";
import FavoriteStar from "../components/FavoriteStar";


const VehicleInfo = () => {

    const { vehicle } = useVehicleStore();

    const updateVehicle = useVehicleStore(state => state.updateVehicle);

    const [ vehicles, setVehicles ] = useState([]);

    const [ isSearch, setIsSearch ] = useState(false);

    const [ isNullData, setIsNullData ] = useState(false);
    
    const [ searchError, setSearchError ] = useState("");

    const [ startDate, setStartDate ] = useState(new Date());

    const [ isClickVehicle, setIsClickVehicle ] = useState(false);

    const { memberVehicle, updateMemberVehicle, setMemberVehicle } = useMemberVehicleStore();

    const navigate = useNavigate();

    const memberToken = localStorage.getItem("member-token");

    const memberIdx =  memberToken ? JSON.parse(memberToken).memberIdx : null

    const queryClient = useQueryClient();

    const vehicleMileage = useInput("");   // 최초 등록 키로수
    const vehicleNumber = useInput("");    // 차량번호
    const vehicleVincode = useInput("");   // VIN 코드


    useEffect(() => {
        //초기 렌더에서 updateMemberVehicle 실행하지 않기
        if (!vehicle || !vehicle.id) return;
        if (!memberIdx) return; 

        if (memberVehicle) {
            vehicleMileage.setValue(memberVehicle.vehicleMileage ?? "");
            vehicleNumber.setValue(memberVehicle.vehicleNumber ?? "");
            vehicleVincode.setValue(memberVehicle.vehicleVincode ?? "");
        }

        if (memberVehicle.vehicleDeliveryDay) {
            setStartDate(new Date(memberVehicle.vehicleDeliveryDay));
            }

        // updateMemberVehicle({
        //     vehicleId: vehicle.id,
        //     memberIdx: memberIdx,
        // });
    }, [memberVehicle]); 

    
    const createMutation = useMutation({
        mutationFn: async (payload) => api.post('/api/member/vehicle', payload),
        onSuccess: () => {
            alert("차량정보가 등록되었습니다.");
            queryClient.invalidateQueries(["memberVehicles"]);
        },
        onError: (error, variables, context) => {
            console.log("등록시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
        console.log('Mutation settled (success or failure)');
        },
    });

    const updateFavoriteMutaion = useMutation({
        mutationFn: async (payload) => api.put(`/api/member/vehicle/favorite/${payload.id}`, payload),
        onSuccess: () => {
            queryClient.invalidateQueries(["memberVehicles"]);
        },
        onError: (error, variables, context) => {
            console.log("등록시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
        console.log('Mutation settled (success or failure)');
        },
    });

    const sPage = 1;
    const pageSize = 3;
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading
    } = useInfiniteFetch("memberVehicles", `/api/member/vehicles/${memberIdx}`, { sPage:sPage, pageSize:pageSize });

    if (isLoading) return <p>로딩중...</p>;

    // 모든 페이지의 list를 합치기
    const allVehicles = data?.pages?.flatMap((page) => page.list) ?? [];

    const search = () => {
        if(!vehicle.vehicleCompanyId) {
            setSearchError('회사를 선택하세요.');
            return;
        }
        if(!vehicle.vehicleType) {
            setSearchError('차량종류 선택하세요.');
            return;
        }
        if(!vehicle.vehicleFuelType) {
            setSearchError('차량연료 종류를 선택하세요.');
            return;
        }
        if(!vehicle.vehicleWheelType) {
            setSearchError('차량구동 종류를 선택하세요.');
            return;
        }

        setSearchError("");
        setIsSearch(true);

        api.get(`/api/vehicle/company/${vehicle.vehicleCompanyId}/type/${vehicle.vehicleType}/fuel/${vehicle.vehicleFuelType}/wheel/${vehicle.vehicleWheelType}`)
            .then((res) => {
                console.log(res);
                if (res.status === 200) {
                    setVehicles(res.data.result);
                    if (res.data.result.length === 0) {
                        setIsNullData(true);
                    } else {
                        setIsNullData(false);
                    }
                }
            })
            .catch((err) => {
                console.log(err);
            })
    };

    const click = (e) => {
        const { name, dataset } = e.currentTarget;
        // 2) update 호출
        updateVehicle({
            [name]: dataset.name,
            id: Number(dataset.id || 0)
        });
        // 3) 최신값 확인(선택)
        console.log(useVehicleStore.getState().vehicle);
        setIsSearch(false);
        setIsClickVehicle(true);

        updateMemberVehicle({
            vehicleName : dataset.name
        });
    }

    const handleDeliveryDay = (value) => {
        setStartDate(value);
        updateMemberVehicle({
            vehicleDeliveryDay : formatDate(value)
        });
    };

    const saveMemberVehicle = () => {
        const memberToken = localStorage.getItem("member-token");
        const memberIdx =  memberToken ? JSON.parse(memberToken).memberIdx : null

        // 로컬 상태에서 직접 payload 구성
        const payload = {
            vehicleId: vehicle.id,
            memberIdx,
            vehicleName: vehicle.vehicleName,
            vehicleYear: memberVehicle.vehicleYear,
            vehicleDeliveryDay: formatDate(startDate),
            vehicleMileage: vehicleMileage.value,
            vehicleNumber: vehicleNumber.value,
            vehicleVincode: vehicleVincode.value,
        };
       
        createMutation.mutate(payload);

        setMemberVehicle(payload);
    }

    const formatDate = (date) => {
        if (!date) return "";
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const goManage = (e) => {
        const {name, dataset} = e.currentTarget;
        const memberVehicleId = dataset.vehicleid;
        updateMemberVehicle({
            id : memberVehicleId,
            vehicleId : dataset.carid
        })
        navigate(`/vehicle/manage`);
    }

    const toggleFavoriteHandle = (e) => {
        const {name, dataset} = e.currentTarget;
        let isFavorite = dataset.favorite;
        let id = dataset.id;

        if (isFavorite === 'true') {
            isFavorite = false;
        } else {
            isFavorite = true
        }
        const payload = {};
        payload.id = id;
        payload.isFavorite = isFavorite;

        updateFavoriteMutaion.mutate(payload);
    }

    return (

        <div className="container mt-4">
            <div className="row">

                <div className="col-md-6">
                    <h3 className="mb-3">내차 목록</h3>

                    {
                        allVehicles.map((vehicle) => (
                            <div key={vehicle.id} data-vehicleid={vehicle.id} data-carid={vehicle.vehicleId} className="card mb-4 shadow" style={{ borderRadius: "14px", overflow: "hidden" }} >
                                
                                {/* 즐겨찾기 '별' */}
                                <FavoriteStar 
                                    toggleHandle={toggleFavoriteHandle} 
                                    id={vehicle.id}
                                    isFavorite={vehicle.isFavorite}
                                />

                                <div className="card-body" style={{ background: "linear-gradient(135deg, #fafafa, #f0f0f5)" }} data-vehicleid={vehicle.id} data-carid={vehicle.vehicleId} onClick={goManage}>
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
                    {/* {!hasNextPage && <p>모든 데이터를 불러왔습니다</p>} */}
                </div>
                

                {/* ------------------ 우측 : 신규 등록 화면 ------------------ */}
                <div className="col-md-6">
                    <h3 className="mb-3">신규 등록</h3>
                    <VehicleCommonSelectbox
                        searchType={"vehicle_company"}
                        selectboxName={"vehicleCompanyId"}
                        defaultMessage={"차량회사를 선택하세요"}
                        setSearchError={setSearchError}
                        queryKey={"vehicle_company"}
                    />
                    <VehicleCommonSelectbox
                        searchType={"vehicle_type"}
                        selectboxName={"vehicleType"}
                        defaultMessage={"차량종류를 선택하세요"}
                        setSearchError={setSearchError}
                        queryKey={"vehicle_type"}
                    />
                    <VehicleCommonSelectbox
                        searchType={"vehicle_fuel_type"}
                        selectboxName={"vehicleFuelType"}
                        defaultMessage={"차량연료 종류를 선택하세요"}
                        setSearchError={setSearchError}
                        queryKey={"vehicle_fuel_type"}
                    />
                    <VehicleCommonSelectbox
                        searchType={"vehicle_wheel_type"}
                        selectboxName={"vehicleWheelType"}
                        defaultMessage={"차량구동 종류를 선택하세요"}
                        setSearchError={setSearchError}
                        queryKey={"vehicle_wheel_type"}
                    />
                    {searchError && <p style={{ color: "red" }}>{searchError}</p>}

                    <button className="btn btn-primary mt-2" onClick={search}>검색</button>

                    {/* 검색 결과 */}
                    <div className="mt-3">
                        {isSearch && !isNullData && (
                            <>
                                <div><strong>검색된 차량 종류</strong></div>
                                {vehicles.map((vehicle) => (
                                    <div key={vehicle.id} className="d-flex align-items-center gap-2 mt-1">
                                        <span>{vehicle.vehicleName}</span>
                                        <button
                                            className="btn btn-sm btn-outline-secondary"
                                            name="vehicleName"
                                            data-id={vehicle.id}
                                            data-name={vehicle.vehicleName}
                                            onClick={click}
                                        >
                                            선택
                                        </button>
                                    </div>
                                ))}
                            </>
                        )}

                        {isSearch && isNullData && (
                            <span>검색된 차량이 없습니다.</span>
                        )}
                    </div>
                    
                    {/* 차량 상세 입력 */}
                    {isClickVehicle && (
                    <div className="mt-4 p-3 border rounded bg-light">
                        <h5>차량 상세 정보 입력</h5>

                        <div className="mt-2">
                            <strong>차량명 :</strong> {vehicle.vehicleName}
                        </div>

                        <div className="mt-3">
                            <span>차량년식</span>
                            <YearSelectbox
                                selectName={"vehicleYear"}
                                startYear={"2000"}
                                endYear={"2025"}
                            />
                        </div>

                        <div className="mt-3">
                            <span>출고일</span>
                            <DatePicker
                                name="vehicleDeliveryDay"
                                selected={startDate}
                                onChange={handleDeliveryDay}
                                locale={ko}
                                dateFormat="yyyy-MM-dd"
                                showYearDropdown
                                scrollableYearDropdown
                                yearDropdownItemNumber={50}
                                showPopperArrow={false}
                                customInput={<Form.Control as="textarea" rows={1} style={{ width: "250px" }} />}
                            />
                        </div>

                        <div className="mt-3">
                            <span>최초 등록 키로수</span>
                            <input type="number" {...vehicleMileage} className="form-control d-inline w-auto mx-2" />KM
                        </div>

                        <div className="mt-3">
                            <span>차량번호</span>
                            <input type="text" {...vehicleNumber} className="form-control d-inline w-auto mx-2" />
                        </div>

                        <div className="mt-3">
                            <span>차량 VIN코드</span>
                            <input type="text" {...vehicleVincode} className="form-control d-inline w-auto mx-2" />
                        </div>

                        <div className="mt-3">
                            <button className="btn btn-success" onClick={saveMemberVehicle}>
                                차량정보 등록
                            </button>
                        </div>
                    </div>
                    )}
                </div>
            </div>
        </div>
    
    );

};
export default VehicleInfo;    
