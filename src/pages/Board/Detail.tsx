import DetailBody from "components/board/DetailBody";
import CancelButton from "components/buttons/CancelButton";
import SaveButton from "components/buttons/SaveButton";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

const Detail: React.FC = () => {

    const [params] = useSearchParams();

    const [isUpdate, setIsUpdate] = useState(false);

    const boardId = Number(params.get("id") || 0);

    return (
        <div>
            <DetailBody
                boardId={boardId}
                isUpdate={isUpdate}
                setIsUpdate={setIsUpdate}
            />
            {
                isUpdate === false && (
                    <SaveButton
                        buttonStr="수정"
                        saveFunc={()=> setIsUpdate(true)}
                    />                 
                )
            }
            {
                isUpdate === true && (
                    <CancelButton
                        buttonStr="취소"
                        cancelFunc={()=> setIsUpdate(false)}
                    />                 
                )
            }
              
        </div>
    )
};

export default Detail;