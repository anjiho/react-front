import React from "react";
import "react-datepicker/dist/react-datepicker.css";

import { UseVehicles } from "../components/vehicle/UseVehicles";
import { CreateMyVehicle } from "../components/vehicle/CreateMyVehicle";


const VehicleInfo: React.FC = () => {
 
    const memberToken = localStorage.getItem("member-token");
    const memberIdx: number = memberToken ? (JSON.parse(memberToken).value.memberIdx as number) : 0;

    return (
        <div className="container mt-4">
            <div className="row">
                
                {/* ------------------ 좌측 : 내차 목록 화면 ------------------ */}
                <UseVehicles
                    memberIdx={memberIdx}
                />
                
                {/* ------------------ 우측 : 신규 등록 화면 ------------------ */}
                <CreateMyVehicle
                    memberIdx={memberIdx}
                />
                
            </div>
        </div>
    )
}

export default VehicleInfo;