import React, { useState } from "react";
import { useOilChangeHistory, useCreateOilChangeHistory } from "../../hook/useMemberVehicle";
import useMemberVehicleStore from "store/useMemberVehicleStore";
import OilChangeAdd from "components/buttons/OilChangeAdd";
import MileageModal from "../../components/modal/MileageModal";

export const OilChangeHistorys = () => {

    const { memberVehicle } = useMemberVehicleStore();

    const [show, setShow] = useState(false);
    
    const [ modalTitle, setModalTitle ] = useState("");

    const [ manageType, setManageType ] = useState("");

    const [ returnMileage, setReturnMileage ] = useState(0);

    const useCreateOilChangeHistoryMutation = useCreateOilChangeHistory();
    
    const {
        data: oilChangeHistorys,
        isLoading: oilChangeHistorysLoading,
        isError: oilChangeHistoryError
    } = useOilChangeHistory(memberVehicle.vehicleId, memberVehicle.id);

    if (oilChangeHistorysLoading) return;

    if (!oilChangeHistorys) return;

    if (oilChangeHistoryError) alert("데이터를 불러오는 중 오류가 발생했습니다.");
    
    const { vehicleInfo, totalMileage, engineOilChanges, brakeOilChanges, ignitionCoilChanges } = oilChangeHistorys;

    const handleOpen = (popupTitle: string, oilType: string) => {
        setShow(true);
        setModalTitle(popupTitle);
        setReturnMileage(0);
        setManageType(oilType);
    };

    const handleClose = () => setShow(false);

    const addMileage = () => {
        const payload = {
            vehicleId : memberVehicle.vehicleId,
            memberVehicleId : memberVehicle.id,
            vehicleMileage : returnMileage,
            oilType : manageType
        };
        console.log(payload);
        useCreateOilChangeHistoryMutation.mutate(payload);
        
        setShow(false);
    };

    return (
        <>
            <h5>기본정보</h5>
            <span>{vehicleInfo.companyName} {vehicleInfo.vehicleName}[{vehicleInfo.wheelName}] -  총 키로수 : {totalMileage? totalMileage.toLocaleString() : 0}KM</span>

            <h3>오일 교체 내역</h3>
            <h5>엔진 오일</h5>
            {
                engineOilChanges?.map((oil) =>
                (
                    <div>
                        교체 키로수<span>{oil.vehicleMileage.toLocaleString()}</span>
                        등록일<span>{oil.createdAt}</span>
                        
                    </div>
                ))
            }
            {
                engineOilChanges.length === 0 && (
                    <div>내역이 없습니다</div>
                )
            }
            <OilChangeAdd
                    handleOpen={()=>handleOpen("엔진 오일 내역 등록", "ENGINE")}
                    buttonStr="엔진오일 기록등록"
                />
            <h5>브레이크 오일</h5>
            {
                brakeOilChanges.map((oil) =>
                (
                    <div>
                        교체 키로수<span>{oil.vehicleMileage.toLocaleString()}</span>
                        등록일<span>{oil.createdAt}</span>
                    </div>
                ))
            }
            {
                brakeOilChanges.length === 0 && (
                    <div>내역이 없습니다</div>
                )
            }
            <OilChangeAdd
                handleOpen={()=>handleOpen("브레이크 오일 내역 등록", "BRAKE")}
                buttonStr="브레이크오일 기록등록"
            />

            <h5>첨화코일</h5>
            {
                ignitionCoilChanges.map((coil) =>
                (
                    <div>
                        교체 키로수<span>{coil.vehicleMileage.toLocaleString()}</span>
                        등록일<span>{coil.createdAt}</span>
                    </div>
                ))
            }
            {
                ignitionCoilChanges.length === 0 && (
                    <div>내역이 없습니다</div>
                )
            }
            <OilChangeAdd
                handleOpen={()=>handleOpen("점화코일 오일 내역 등록", "IGNITION")}
                buttonStr="점화코일 기록등록"
            />
                <>
                <MileageModal
                    showState={show}
                    confirmFn={addMileage}
                    closeFn={handleClose}
                    modalTitle={modalTitle}
                    setReturnMileage={setReturnMileage}
                />
                </>
        </>
    );
};

export default OilChangeHistorys;