import React, { useEffect } from "react";
import Input from "components/board/Input";
import SaveButton from "components/buttons/SaveButton";
import useBoardStore from "store/useBoardStore";
import { useCreateBoard } from "hook/useBoard";
import useComposePopupStore from "store/useComposePopupStore";
import { getLocalStorageValueByKey } from "utils/commonUtils";
import useMemberStore from "store/useMemberStore";

const Write: React.FC = () => {

    const { member } = useMemberStore();

    const { board, setMemberIdx, reset } = useBoardStore();

    const { isOpen, close } = useComposePopupStore();

    const useCreateBoardMutaion = useCreateBoard();

    useEffect(() => {
        // const memberIdx = getLocalStorageValueByKey("member-token", "memberIdx");
        setMemberIdx(member.memberIdx);
    }, [setMemberIdx])

    const handleSave = () => {

        if (!board.title) {
            alert("제목을 입력하세요");
            return;
        }
        if (!board.contents) {
            alert("내용을 입력하세요");
            return;
        }

        const isConfirm = window.confirm('저장하시겠습니까?');
        if (isConfirm) {
            const formData = new FormData();

            formData.append("data", new Blob([JSON.stringify(board)], { type: "application/json" }));
            board.fileList.forEach((file: File) => {
                formData.append("fileList", file);
            });
            useCreateBoardMutaion.mutate(formData);
            
            if (isOpen) {
                close();
                reset();
            }
        }
    };


    return (
        <div>
            <Input/>

            <SaveButton
                buttonStr="저장"
                saveFunc={handleSave}
            />
        </div>
    );
};

export default Write;