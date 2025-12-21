import React from "react";
import { Button } from "react-bootstrap";

export interface OilChangeAddProps {
    handleOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
    buttonStr: string;
}

const OilChangeAdd = ({ handleOpen, buttonStr } : OilChangeAddProps) => {
    return (
        <Button 
            variant="primary" 
            onClick={handleOpen} 
        >
        {buttonStr}
        </Button>
    );
}

export default OilChangeAdd;