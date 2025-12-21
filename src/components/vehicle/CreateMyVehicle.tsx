import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import Form from "react-bootstrap/Form";

import { useVehiclesBySearch } from "../../hook/useVehicle";
import { useInput, useInputNumber } from "../../hook/customHook";
import useVehicleStore from "store/useVehicleStore";
import { VehicleSelectbox, YearSelectbox } from "components/selectbox/VehicleSelectbox";
import useMemberVehicleStore from "store/useMemberVehicleStore";

import { formateDate } from "utils/dateUtils";
import { useCreateMemberVehicle } from "hook/useMemberVehicle";

export interface CreateMyVehicleProps {
    memberIdx: number;
};

export const CreateMyVehicle = ({memberIdx}:  CreateMyVehicleProps) => {

    const { vehicle, updateVehicle } = useVehicleStore();

    const { memberVehicle, updateMemberVehicle } = useMemberVehicleStore();

    const [ isSearch, setIsSearch ] = useState(false);
    
    const [ isClickVehicle, setIsClickVehicle ] = useState(false);

    const [ searchError, setSearchError ] = useState("");

    const [ startDate, setStartDate ] = useState(new Date());

    const useCreateMemberVehicleMutation = useCreateMemberVehicle();

    const vehicleMileage = useInputNumber(0);   // 최초 등록 키로수
    const vehicleNumber = useInput("");    // 차량번호
    const vehicleVincode = useInput("");   // VIN 코드


    //차량 검색(즉시 호출 x)
    const { 
        data, 
        isLoading,
        refetch,
        isError
        } = useVehiclesBySearch(
        vehicle.vehicleCompanyId, vehicle.vehicleType, vehicle.vehicleFuelType, vehicle.vehicleWheelType
    );

    if (isLoading) return <p>차량 검색중....</p>;

    if (isError) {
        console.error("vehiclesData Error {}", isError);
        return <p>데이터를 불러오는 중 오류가 발생했습니다.</p>;
    };

    const search = () => {
        refetch();
        setIsSearch(true);
    };

    const handleVehicle = (vehicleId: number, vehicleName: string) => {
        setIsClickVehicle(true);

        updateVehicle({
            vehicleName: vehicleName,
            id: vehicleId
        });
        
        updateMemberVehicle({
            vehicleName : vehicleName
        });
    };

    const handleDeliveryDay = (value: any) => {
            setStartDate(value);
            updateMemberVehicle({
                vehicleDeliveryDay : formateDate(value, "YYYY-MM-DD")
            });
    };
    
    const saveMemberVehicle = () => {
        useCreateMemberVehicleMutation.mutate({
            id: 0,
            vehicleId: vehicle.id,
            memberIdx,
            vehicleName: vehicle.vehicleName,
            vehicleYear: memberVehicle.vehicleYear,
            vehicleDeliveryDay: memberVehicle.vehicleDeliveryDay,
            vehicleMileage: vehicleMileage.value,
            vehicleNumber: vehicleNumber.value,
            vehicleVincode: vehicleVincode.value
        });
            // setMemberVehicle(payload);
    };

    return (
        <div className="col-md-6">
            <h3 className="mb-3">신규 등록</h3>
            <VehicleSelectbox
                searchType={"vehicle_company"}
                selectboxName={"vehicleCompanyId"}
                defaultMessage={"차량회사를 선택하세요"}
                setSearchError={setSearchError}
                queryKey={"vehicle_company"}
            />
            <VehicleSelectbox
                searchType={"vehicle_type"}
                selectboxName={"vehicleType"}
                defaultMessage={"차량종류를 선택하세요"}
                setSearchError={setSearchError}
                queryKey={"vehicle_type"}
            />
            <VehicleSelectbox
                searchType={"vehicle_fuel_type"}
                selectboxName={"vehicleFuelType"}
                defaultMessage={"차량연료 종류를 선택하세요"}
                setSearchError={setSearchError}
                queryKey={"vehicle_fuel_type"}
            />
            <VehicleSelectbox
                searchType={"vehicle_wheel_type"}
                selectboxName={"vehicleWheelType"}
                defaultMessage={"차량구동 종류를 선택하세요"}
                setSearchError={setSearchError}
                queryKey={"vehicle_wheel_type"}
            />
            {searchError && <p style={{ color: "red" }}>{searchError}</p>}

            <button type="button" className="btn btn-primary mt-2" onClick={search}>검색</button>

            
            <div className="mt-3">
                {isSearch === true && (
                    <>
                        {isSearch && data && data.length > 0 && (
                            <div><strong>검색된 차량 종류</strong></div>
                        )}
                        
                        {data?.map((vehicle: any) => (
                            <div key={vehicle.id} className="d-flex align-items-center gap-2 mt-1">
                                <span>{vehicle.vehicleName}</span>
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    name="vehicleName"
                                    onClick={() => handleVehicle(vehicle.id, vehicle.vehicleName)}
                                >
                                    선택
                                </button>
                            </div>
                        ))}
                    </>
                )}

                {isSearch === true && data?.length === 0 && (
                    <span>검색된 차량이 없습니다.</span>
                )}
            </div>
            
            {isClickVehicle && (
            <div className="mt-4 p-3 border rounded bg-light">
                <h5>차량 상세 정보 입력</h5>

                <div className="mt-2">
                    <strong>차량명 :</strong> {vehicle.vehicleName}
                </div>

                <div className="mt-3">
                    <span>차량년식</span>
                    <YearSelectbox
                        selectboxName={"vehicleYear"}
                        startYear={2000}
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
                    <input type="number" className="form-control d-inline w-auto mx-2" {...vehicleMileage}/>KM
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
    )
};

export default CreateMyVehicle;
