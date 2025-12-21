import {create} from 'zustand';

export interface BoardSearch {
    value: string;
    type: string;
};

interface BoardSearchStore {
    boardSearch: BoardSearch;
    setBoardSearch: (BoardSearch: BoardSearch) => void;
    updateBoardSearch: (data: Partial<BoardSearch>) => void;
}

const defaultBoardSearch: BoardSearch = {
    value: "",
    type: ""
};

const useBoardSearchStore = create<BoardSearchStore>()(
    (set) => ({
        boardSearch: defaultBoardSearch,

        setBoardSearch: (newBoardSearch) => set({ boardSearch: newBoardSearch }),

        updateBoardSearch: (data) => set((state) => ({
            boardSearch: { ...state.boardSearch, ...data }
        })),
    })
)

export default useBoardSearchStore;