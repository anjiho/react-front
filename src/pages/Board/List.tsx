import React from "react";
import TableList from "components/board/TableList";
import Search from "components/board/Search";
import Pagination from "components/common/Pagination";
import MoveButton from "components/buttons/MoveButton";
import PopupButton from "components/buttons/PopupButton";
import WritePopup from "pages/Board/WritePopup";
import useComposePopupStore from "store/useComposePopupStore";

const List: React.FC = () => {

    const { open } = useComposePopupStore();

    return (
        <div>
            <Search/>

            <TableList
                pageSize={5}
            />

            {/* <MoveButton
                buttonStr="글쓰기"
                movePath="/board/write"
            /> */}

            <PopupButton
                buttonStr="새 글 쓰기"
                popupFunc={open}
            />

            <Pagination/>

            <WritePopup/>

        </div>
    );
};

export default List;