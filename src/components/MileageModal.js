import React, { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";

const MileageModal = ({ showState, confirmFn, closeFn, modalTitle, setReturnMileage }) => {

    const [ mileage, setMileage ] = useState("");

    useEffect(() => {
        if (showState) {
            setMileage("");
            setReturnMileage("");
        }
    },[showState]) // ★ showState 변화 감지

    // 숫자만 남기고 콤마 적용
    const handleMileageChange = (e) => {
        const rawValue = e.target.value.replace(/,/g, ""); // 콤마 제거
        if (!/^\d*$/.test(rawValue)) return; // 숫자만 입력
        setMileage(rawValue);
        
    }

    // 숫자 → 콤마 문자열 변환함수
    const formatWithComma = (num) => {
        if (!num) return "";
        setReturnMileage(num);
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    return (
        <Modal show={showState} onHide={closeFn} centered>
            <Modal.Header closeButton>
            <Modal.Title>{modalTitle}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <input type="text" placeholder="등록할 키로수를 숫자로 입력하세요" value={formatWithComma(mileage)} name="mileage" onChange={handleMileageChange}/>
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
}

export default MileageModal;