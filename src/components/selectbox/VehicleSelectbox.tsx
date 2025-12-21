import React from "react";
import { useVehicleSelectbox  } from "../../hook/useSelectbox";
import useVehicleStore from "../../store/useVehicleStore";
import { Common } from "services/selectbox.service";
import useMemberVehicleStore from "store/useMemberVehicleStore";
import { formateDate } from "utils/dateUtils";

interface VehicleSelectboxProps {
    searchType: string;
    selectboxName: string;
    defaultMessage: string;
    queryKey: string;
    setSearchError: Function;
}

export const VehicleSelectbox = ({searchType, selectboxName, defaultMessage, queryKey, setSearchError}: VehicleSelectboxProps) => {

    const { vehicle, updateVehicle } = useVehicleStore();

    const { data, isLoading } = useVehicleSelectbox(searchType, queryKey);

    if (isLoading) return ;

    const handleChange = (e: any) => {
        if (e.target.value) {
            setSearchError(false);
        }
        const { name, value} = e.target;
        updateVehicle({
            [name]:value
        });
    };

    return (
        <select name={selectboxName} className="form-control" onChange={handleChange} value={vehicle[selectboxName as keyof typeof vehicle] || ""}>
            <option value="">{defaultMessage}</option>
            {
                data?.result?.map((selectbox: Common) => (
                    <option key={selectbox.value} value={selectbox.value}>
                        {selectbox.key as string}
                    </option>
                ))
            }
        </select>
    );
};


interface YearSelectboxProps {
    selectboxName: string;
    startYear: number;
}

export const YearSelectbox = ({ selectboxName, startYear } : YearSelectboxProps) => {
    
    const { updateMemberVehicle } = useMemberVehicleStore();

    const nowYear = formateDate(new Date(), "YYYY");
    
    console.log(nowYear);

    let years: number[] = [];
    for (let i = startYear; i <= Number(nowYear); i++) {
        years.push(i);
    }

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        updateMemberVehicle({
            [name]:value
        });
    }

    return (
        <select name={selectboxName} className="form-control" onChange={handleChange}>
            <option value="">년식을 선택하세요</option>
            {
                years.map(year => (
                    <option value={year}>{year}년식</option>
                ))
            }
        </select>
    );
}

