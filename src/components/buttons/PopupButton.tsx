import React from "react";
import { Button } from "react-bootstrap";

export interface PopupButtonProps {
    popupFunc: (e: React.MouseEvent<HTMLButtonElement>) => void;
    buttonStr: string;
};

const PopupButton = ({ buttonStr, popupFunc } : PopupButtonProps) => {
    return (
        <div className="container my-4">
            <div className="mb-3">
                <Button 
                    variant="primary" 
                    onClick={popupFunc} 
                >
                {buttonStr}
                </Button>
            </div>
        </div>
    );
}

export default PopupButton;