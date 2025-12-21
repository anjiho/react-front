import CancelButton from "components/buttons/CancelButton";
import SaveButton from "components/buttons/SaveButton";
import { useBoardDetail, usePutBoard } from "hook/useBoard";
import React, { useEffect } from "react";
import { BoardDetailResponse, PutBoardParams } from "services/board.service";
import useBoardStore, { Board } from "store/useBoardStore";
import useMemberStore from "store/useMemberStore";

interface DetailBodyProps {
    boardId: number;
    isUpdate: boolean;
    setIsUpdate: Function;
};

const DetailBody = ({ boardId, isUpdate, setIsUpdate } : DetailBodyProps) => {

    const usePutBoardMutation = usePutBoard();

    const { board, setBoard } = useBoardStore();

    const { member } = useMemberStore();

    const { data, isLoading, isError } = useBoardDetail(boardId);

    const detailData: BoardDetailResponse | null = data?.result || null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const name = e.currentTarget.name as keyof Board;
        const value = e.currentTarget.value;

        setBoard({
            ...board,
            [name]: value
        });
    };

    const handleUpdate = () => {
        const isConfirm = window.confirm('수정하시겠습니까?');
        if (isConfirm) {
            usePutBoardMutation.mutate(board, {
                onSuccess: () => {
                    setIsUpdate(false); //성공 후 실행
                }
            });    
        }
    };

    const mapDetailToBoard = (detail: BoardDetailResponse): Board => {
        return {
            id: detail.id ?? 0,               // API에서 id 안 오면 0
            title: detail.title,
            contents: detail.contents,
            memberIdx: member.memberIdx, // detail에 없으면 0 넣기
            fileList: []                      // 상세 조회에서 파일을 받는다면 FileInfo[] → File[] 변환 필요
        };
    };

    useEffect(() => {
        if (detailData) {
            setBoard(mapDetailToBoard(detailData));
        }
    }, [detailData]);

    if (isLoading) return <p>불러오는중...</p>

    if (isError) alert("에러발생")

    return (
        <div>
            {isUpdate === false && 
                (   
                    <>
                    <div>
                        제목 : <span>{detailData?.title}</span>
                    </div>
                    <div>
                        내용 : <span>{detailData?.contents}</span>
                    </div>
                    <div>
                        작성일 : <span>{detailData?.createdAt}</span>
                    </div>
                    </>
                )
            }
            {isUpdate === true && 
                (
                    <>
                    <div>
                        제목 : <input 
                                type="text" 
                                name="title" 
                                value={board.title}
                                onChange={handleChange}
                              />
                    </div>
                    <div>
                        내용 : <textarea 
                                name="contents" 
                                cols={20} 
                                rows={10} 
                                value={board.contents}
                                onChange={handleChange}
                              />
                    </div>
                    <div>
                        <SaveButton
                            buttonStr="확인"
                            saveFunc={handleUpdate}
                        /> 
                    </div>
                    
                    </>
                )
            }
            
        </div>
    );
};

export default DetailBody;