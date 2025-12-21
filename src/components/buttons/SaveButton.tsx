import React from "react";
import { Button } from "react-bootstrap";

export interface SaveButtonProps {
    saveFunc: (e: React.MouseEvent<HTMLButtonElement>) => void;
    buttonStr: string;
};

const SaveButton = ({ buttonStr, saveFunc } : SaveButtonProps) => {
    return (
        <div className="container my-4">
            <div className="mb-3">
                <Button 
                    variant="primary" 
                    onClick={saveFunc} 
                >
                {buttonStr?buttonStr??"":"저장"}
                </Button>
            </div>
        </div>
    );
}

export default SaveButton;