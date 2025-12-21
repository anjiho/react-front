import React, { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { handleMileageChange, formatWithComma } from "../../utils/commonUtils";

export interface MileageModalProp {
    showState: boolean;
    confirmFn: (e: React.MouseEvent<HTMLButtonElement>) => void;
    closeFn: () => void;
    modalTitle: string;
    setReturnMileage: Function;

}

const MileageModal = ({ showState, confirmFn, closeFn, modalTitle, setReturnMileage }: MileageModalProp) => {

    const [ mileage, setMileage ] = useState("");

    useEffect(() => {
        if (showState) {
            setMileage("");
            setReturnMileage("");
        }
    },[showState]) // ★ showState 변화 감지
    
    return (
        <Modal show={showState} onHide={closeFn} centered>
            <Modal.Header closeButton>
            <Modal.Title>{modalTitle}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <input type="text" placeholder="등록할 키로수를 숫자로 입력하세요" value={formatWithComma(mileage, setReturnMileage)} name="mileage" onChange={(e) => handleMileageChange(e, setMileage)}/>
            </Modal.Body>

            <Modal.Footer>
            <Button variant="secondary" onClick={closeFn}>
                닫기
            </Button>
            <Button variant="primary" onClick={confirmFn}>
                확인
            </Button>
            </Modal.Footer>
        </Modal>
    )
};

export default MileageModal;
