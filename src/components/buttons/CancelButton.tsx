import React from "react";
import { Button } from "react-bootstrap";

export interface CancelButtonProps {
    cancelFunc: (e: React.MouseEvent<HTMLButtonElement>) => void;
    buttonStr: string;
};

const CancelButton = ({ buttonStr, cancelFunc } : CancelButtonProps) => {
    return (
        <div className="container my-4">
            <div className="mb-3">
                <Button 
                    className="btn btn-danger"
                    onClick={cancelFunc} 
                >
                {buttonStr?buttonStr??"":"취소"}
                </Button>
            </div>
        </div>
    );
}

export default CancelButton;