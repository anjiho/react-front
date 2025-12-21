import React, { useState, useEffect } from "react";
import { useBoards } from "hook/useBoard";
import useBoardSearchStore from "store/useBoardSearchStore";
import usePaginationStore from "store/usePagingStore";
import { useNavigate } from "react-router-dom";


export interface TableListProps {
    pageSize: number;
}

export const TableList = ({ pageSize }: TableListProps) => {

    const navigate = useNavigate();

    // const [page, setPage] = useState(1);

    const { currentPage, setTotalCount, setPageSize } = usePaginationStore();

    const { boardSearch } = useBoardSearchStore();

    const { 
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,   // 에러 상태 추가
        error      // 에러 객체 추가
    } = useBoards(currentPage, boardSearch.type, boardSearch.value, pageSize);

    useEffect(() => {
        setPageSize(pageSize);

        if (data?.pages?.[0]?.result?.totalCount !== undefined) {
            setTotalCount(data.pages[0].result.totalCount);
        }
    }, [data]);

    const allDatas = data?.pages ? data.pages.flatMap((page) => page?.result.list || []) : [];

    // if (allDatas.length === 0) return <p>데이터가 없습니다.</p>

    if (isLoading) return <p>로딩중...</p>

    if (isError) return <p>데이터를 가져오는데 에러가 발생되었습니다.</p>

    const handleTitle = (id: number) => {
        console.log(id);
        navigate(`/board/detail?id=${id}`);
    }

    return (
        <div className="container mt-4">
            <table className="table table-bordered table-hover">
                <thead className="table-light">
                    <tr>
                        <th>제목</th>
                        <th>내용</th>
                        <th>작성자</th>
                        <th>생성일</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    allDatas.length === 0 ? (
                        <tr>
                            <td colSpan={3} style={{ textAlign: "center" }}>
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) :
                    allDatas?.map((board: any) => (
                        <tr key={board.id}>
                            <td
                                className="text-primary"
                                role="button"
                                onClick={() => handleTitle(board.id)}
                            >
                                {board.title}
                            </td>
                            <td>
                                <div className="text-truncate d-inline-block" style={{ maxWidth: "280px" }}>
                                    {board.contents}
                                </div>
                            </td>
                            <td>{board.memberName}</td>
                            <td>{board.createdAt}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default React.memo(TableList);