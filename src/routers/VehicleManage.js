import React, {useEffect, useState} from "react";
import useMemberVehicleStore from "../store/useMemberVehicleStore";
import { useSearchParams } from "react-router-dom";
import useVehicleStore from "../store/useVehicleStore";
import useFetchCache from "../hook/useFetchCache";
import MileageModal from "../components/MileageModal";
import { Button } from "react-bootstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api";


const VehicleManage = () => {
    
    const { memberVehicle } = useMemberVehicleStore();

    const [show, setShow] = useState(false);

    const [ modalTitle, setModalTitle ] = useState("");

    const [ manageType, setManageType ] = useState("");

    const [ returnMileage, setReturnMileage ] = useState(0);

    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: async (payload) => api.post(`/api/member/vehicle/oil-history`, payload),
        onSuccess: () => {
            alert("차량정보가 등록되었습니다.");
            setShow(false);
            queryClient.invalidateQueries([`vehicleManage_${memberVehicle.id}`])
        },
        onError: (error, variables, context) => {
            console.log("등록시 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
        console.log('Mutation settled (success or failure)');
        },
    });

    const { data: vehicleManage, isLoading } = useFetchCache(`vehicleManage_${memberVehicle.id}`, `/api/member/vehicle/manage?vehicleId=${memberVehicle.vehicleId}&memberVehicleId=${memberVehicle.id}`);

    if (isLoading) return <p>로딩중...</p>;

    const vehicleInfo = vehicleManage.vehicleInfo;

    const engineOilChangeHistorys = vehicleManage.engineOilChanges;

    const brakeOilChangeHistorys = vehicleManage.brakeOilChanges;

    const ignitionCoilChanges = vehicleManage.ignitionCoilChanges;

    const handleOpen = (e) => {
        setShow(true);
        const {name, dataset} = e.currentTarget;
        setModalTitle(dataset.title);
        setReturnMileage(0);
        setManageType(dataset.oiltype);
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
        createMutation.mutate(payload);
    }
     

    return (
        <div>
            <h2>차량 관리</h2>
            <h5>기본정보</h5>
            <span>{vehicleInfo.companyName} {vehicleInfo.vehicleName}[{vehicleInfo.wheelName}] -  총 키로수 : {vehicleManage.totalMileage.toLocaleString()}KM</span>

            <h3>오일 교체 내역</h3>
            <h5>엔진 오일</h5>
            {
                engineOilChangeHistorys.map((oil) =>
                (
                    <div>
                        교체 키로수<span>{oil.vehicleMileage.toLocaleString()}</span>
                        등록일<span>{oil.createdAt}</span>
                        
                    </div>
                ))
            }
            {
                engineOilChangeHistorys.length === 0 && (
                    <div>내역이 없습니다</div>
                )
            }
            <Button variant="primary" onClick={handleOpen} data-title="엔진 오일 내역 등록" data-oiltype="ENGINE">
                교체 기록 등록
            </Button>

            <h5>브레이크 오일</h5>
            {
                brakeOilChangeHistorys.map((oil) =>
                (
                    <div>
                        교체 키로수<span>{oil.vehicleMileage.toLocaleString()}</span>
                        등록일<span>{oil.createdAt}</span>
                    </div>
                ))
            }
            {
                brakeOilChangeHistorys.length === 0 && (
                    <div>내역이 없습니다</div>
                )
            }
            <Button variant="primary" onClick={handleOpen} data-title="브레이크 오일 내역 등록" data-oiltype="BRAKE">
                교체 기록 등록
            </Button>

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
            <Button variant="primary" onClick={handleOpen} data-title="점화 코일 내역 등록" data-oiltype="IGNITION">
                교체 기록 등록
            </Button>

            <>
            <MileageModal
                showState={show}
                confirmFn={addMileage}
                closeFn={handleClose}
                modalTitle={modalTitle}
                setReturnMileage={setReturnMileage}
            />
            {/* <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                <Modal.Title>{modalTitle}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <input type="text" placeholder="등록할 키로수를 숫자로 입력하세요" value={formatWithComma(mileage)} name="mileage" onChange={handleMileageChange}/>
                </Modal.Body>

                <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    닫기
                </Button>
                <Button variant="primary" onClick={() => alert("확인 클릭!")}>
                    확인
                </Button>
                </Modal.Footer>
            </Modal> */}
            </>

        </div>

    );
}

export default VehicleManage;