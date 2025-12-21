import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export interface MoveButtonProps {
    movePath: string;
    buttonStr: string;
};

const MoveButton = ({ buttonStr, movePath } : MoveButtonProps) => {

    const navigate = useNavigate();

    const move = () => {
        navigate(movePath);
    }
    return (
        <div className="container my-4">
            <Button 
                variant="primary" 
                onClick={move} 
            >
            {buttonStr}
            </Button>
        </div>
    );
}

export default MoveButton;