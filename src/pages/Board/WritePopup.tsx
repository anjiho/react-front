import React from "react";
import Write from "pages/Board/Write";
import useBoardStore from "store/useBoardStore";
import { useCreateBoard } from "hook/useBoard";
import useComposePopupStore from "store/useComposePopupStore";

const WritePopup = () => {

    const {isOpen, close} = useComposePopupStore();

    if (!isOpen) return null;
    
    return (
        <div
            className="position-fixed bottom-0 end-0 m-4"
            style={{ width: "800x", zIndex: 1055 }}
            >
            <div className="card shadow border rounded">
                
                {/* Header */}
                <div className="card-header d-flex justify-content-between align-items-center py-2">
                <h6 className="mb-0">새 글 작성</h6>

                <button
                    className="btn btn-sm btn-light border"
                    onClick={close}
                >
                    ✕
                </button>
                </div>

                {/* Body */}
                <div
                className="card-body p-3"
                style={{
                    maxHeight: "70vh",
                    overflowY: "auto"
                }}
                >
                <Write />

                </div>
            </div>
        </div>
    );
};

export default WritePopup;