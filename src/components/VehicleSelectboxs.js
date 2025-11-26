import React, { useEffect, useState } from "react";
import useVehicleStore from "../store/useVehicleStore";
import api from "../api";
import useMemberVehicleStore from "../store/useMemberVehicleStore";
import useFetchCache from "../hook/useFetchCache";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const VehicleCommonSelectbox = ( {searchType, selectboxName, defaultMessage, setSearchError, queryKey} ) => {

    const { vehicle, updateVehicle } = useVehicleStore();

    // const {data:selectboxs, isLoading} = useQuery({
    //     queryKey: ["selectboxs", searchType],
    //     queryFn: async () => {
    //         const res = await api.get(`/api/common/${searchType}`);
    //         return res.data.result;
    //     },
        
    // })
    
    const {data:selectboxs, isLoading} = useFetchCache(queryKey, `/api/common/${searchType}`);

    if (isLoading) return <p>로딩중...</p>;

    // useEffect(() => {
    //     api.get('/api/common/' + searchType)
    //         .then((res) => {
    //             if (res.status === 200) {
    //                 if (res.data.resultCode === '200') {
    //                     console.log(res.data.result);
    //                     setCompanies(res.data.result);
    //                 }
    //             }
    //         })
    //         .catch((error) => {
    //             console.error(error);
    //         });
    // }, [searchType]); 

    const handleChange = (e) => {
        if (e.target.value) {
            setSearchError(false);
        }
        const { name, value} = e.target;
        updateVehicle({
            [name]:value
        });
        
    };

    return (
        <select name={selectboxName} className="form-control" onChange={handleChange} value={vehicle[selectboxName] || ''}>
            <option value="">{defaultMessage}</option>
            {
                selectboxs.map((selectbox) => (
                    <option key={selectbox.value} value={selectbox.value}>
                        {selectbox.key}
                    </option>
                ))
            }
        </select>
    );
};

export const YearSelectbox = ( { selectName, startYear, endYear } ) => {

    const { updateMemberVehicle } = useMemberVehicleStore();

    const handleChange = (e) => {
        const { name, value} = e.target;
        updateMemberVehicle({
            [name]:value
        });
    }
    let years = [];
    for (let i = Number(startYear); i <= Number(endYear); i++) {
        years.push(i);
    }
    return (
        <select name={selectName} className="form-select" onChange={handleChange}>
            <option value="">년식을 선택하세요</option>
            {
                years.map((year) => (
                    <option value={year}>{year}년</option>
                ))
            }
        </select>
    )
};

// export default VehicleSelectboxs;