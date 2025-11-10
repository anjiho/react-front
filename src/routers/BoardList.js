import React, {useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import ReactPaginate from "react-paginate";
// import Pagination from "react-js-pagination";
// import Paging from "../components/Paging";

const BoardList = () => {
    const navigate = useNavigate();
    const [boardList, setBoardList] = useState([]);
    const [count, setCount] = useState(0);
    const listPerPage = 3;

    const getBoardList = async (page) => {
        try{
            const resp = await (await axios.get(`/api/board/list?page=${page}&size=${listPerPage}`)).data;
            const dataResult = resp.result;
            setBoardList(dataResult.list);
            setCount(dataResult.totalCount / listPerPage);
    
        } catch (error) {
            console.error(error);
        }
        
    };

    const handlePageClick = (e) => {
        getBoardList(e.selected);
      };

    const moveToWrite = () => {
        navigate('write')
    };

    const moveToModify = (e) => {
        navigate(e.target.id + '?mode=modify')
    }

    useEffect(() => {
        getBoardList(0); // 1) 게시글 목록 조회 함수 호출
      }, []);

    const [selectedRows, setSelectedRows] = useState([]);

    // 전체 체크 여부 확인
    const allChecked = selectedRows.length === boardList.length;

    // 개별 체크박스 변경 시
    const handleCheck = (id) => {
        setSelectedRows((prev) =>
            prev.includes(id) ? prev.filter((row) => row !== id) : [...prev, id]
        );
    };

    // "모두 선택" 체크박스 클릭 시
    const handleCheckAll = (e) => {
        setSelectedRows(e.target.checked ? boardList.map((row) => row.idx) : []);
    };

    const deleteRow = async () => {
        const isConfirm = window.confirm('삭제하시겠습니까?');
        if (isConfirm) {
            const data = {'items': selectedRows};
            try {
                await axios.post('/api/board/delete', data)
                            .then((res) => {
                                if (res.status <= 204) {
                                    if (!res.data.isSuccess) {
                                        alert('삭제실패.');    
                                    } else {
                                        navigate(0);
                                    }
                                } else {
                                    alert('삭제실패.');    
                                }
                            });
                } catch(err) {
                    console.log(err);
                }
        }
    }

    return (
        <div>
            <button onClick={moveToWrite}>글등록</button>
            <button onClick={deleteRow}>글삭제</button>
            <br/>
            <table border="1">
                <thead>
                    <tr>
                        <th>
                        <input
                            type="checkbox"
                            checked={allChecked}
                            onChange={handleCheckAll}
                        />
                        </th>
                        <th>순번</th>
                        <th>내용</th>
                        <th>작성일</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                {boardList && boardList.map((board, index) => (
                <tr key={board.idx}>
                    <td>
                    <input
                        type="checkbox"
                        checked={selectedRows.includes(board.idx)}
                        onChange={() => handleCheck(board.idx)}
                        />
                    </td>
                    <td>{boardList.length - index}</td>
                    <td>
                        <Link to={`/board/${board.idx}`}>{board.contents}</Link>
                    </td>
                    <td>{board.createdDate}</td>
                    <td>
                        <button id={board.idx} onClick={moveToModify}>수정</button>
                    </td>
                </tr>
                ))}
                </tbody>
            </table>
            <hr/>
            {/* <Paging page={currentPage} count={count} setPage={setPage} /> */}
            <div>
            <ReactPaginate 
                previousLabel={"<"}
                nextLabel={">"}
                breakLabel={"..."}
                pageCount={count}
                marginPagesDisplayed={2}
                pageRangeDisplayed={5}
                onPageChange={handlePageClick}
                containerClassName={"pagination"}
                activeClassName={"active"}
            />  
            </div>
        </div>
    );
};

export default BoardList;