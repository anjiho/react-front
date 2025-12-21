import { create } from "zustand";

export interface Board {
    id: number;
    title: string;
    contents: string;
    memberIdx: number;
    fileList: File[];
};

const defaultBoard: Board = {
    id: 0,
    title: '',
    contents: '',
    memberIdx: 0,
    fileList: [],
};

interface BoardStore {
    board: Board;
    setBoard: (board: Board) => void;
    addFile: (file: File) => void;
    removeFile: (index: number) => void;
    setMemberIdx: (memberIdx: number) => void;
    reset: () => void;
};

const useBoardStore = create<BoardStore>() (
    (set) => ({
        board: defaultBoard,

        setBoard: (newBoard) => set({board: newBoard}),

        addFile: (file) => 
            set((state) => ({
                board: { 
                    ...state.board, 
                    fileList: [...state.board.fileList, file] 
                },
            })),

        removeFile: (index) =>
            set((state) => {
                const newFiles = [...state.board.fileList];
                newFiles.splice(index, 1);
                return { board: { ...state.board, fileList: newFiles } };
        }),

        setMemberIdx: (memberIdx) => 
            set((state) => ({
                board: {
                    ...state.board,
                    memberIdx: memberIdx
                },
            }
        )),

        reset: () => set({
            board: {
                id: 0,
                title: '',
                contents: '',
                memberIdx: 0,
                fileList: []
            }
        })
    }),
);

export default useBoardStore;