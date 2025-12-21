import React, { useState } from "react";
import useBoardStore, { Board } from "store/useBoardStore";

export const Input = () => {

    const { board, setBoard, addFile, removeFile } = useBoardStore();

    const [fileInputs, setFileInputs] = useState<number[]>([0]); // input 렌더링용
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const name = e.currentTarget.name as keyof Board;
        const value = e.currentTarget.value;

        setBoard({
            ...board,
            [name]: value
        });
    };

    const handleFileChange = (
        index: number,
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        addFile(file);
    };

    const addFileInput = () => {
        setFileInputs((prev) => [...prev, prev.length]);
    };

    const removeFileInput = () => {
        setFileInputs((prev) => prev.length > 1 ? prev.slice(0, -1) : prev);
    };

    const deleteFile = (index: number) => {
        removeFile(index);
    };

    return (
            <div className="container my-4">
                {/* 작성자 */}
                {/* <div className="mb-3">
                    <label className="form-label">작성자</label>
                    <input
                    type="text"
                    name="createdBy"
                    className="form-control"
                    value={board.createdBy}
                    onChange={handleChange}
                    />
                </div> */}

                {/* 제목 */}
                <div className="mb-3">
                    <label className="form-label">제목</label>
                    <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={board.title}
                    onChange={handleChange}
                    />
                </div>

                {/* 내용 */}
                <div className="mb-3">
                    <label className="form-label">내용</label>
                    <textarea
                    name="contents"
                    className="form-control"
                    rows={10}
                    value={board.contents}
                    onChange={handleChange}
                    />
                </div>

                {/* 파일 첨부 */}
                <div className="mb-3">
                    <label className="form-label">파일 첨부</label>

                    {/* 파일 input 목록 */}
                    {fileInputs.map((i) => (
                    <div className="d-flex align-items-center gap-2 mb-2" key={i}>
                        <input
                        type="file"
                        className="form-control"
                        onChange={(e) => handleFileChange(i, e)}
                        />
                        <button
                        className="btn btn-outline-danger"
                        onClick={() => removeFileInput()}
                        >
                        삭제
                        </button>
                    </div>
                    ))}

                    {/* 파일 추가 버튼 */}
                    <button className="btn btn-secondary mt-2" onClick={addFileInput}>
                     + 파일 추가
                    </button>

                {/* 등록된 파일 리스트 */}
                {board.fileList.length > 0 && (
                <ul className="list-group mt-3">
                    {board.fileList.map((file, index) => (
                    <li
                        className="list-group-item d-flex justify-content-between align-items-center"
                        key={index}
                    >
                        {file.name}
                        <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteFile(index)}
                        >
                        삭제
                        </button>
                    </li>
                    ))}
                </ul>
                )}
            </div>
        </div>
    );
};

export default Input;