import {create} from 'zustand';

interface PaginationStore {
    totalCount: number;
    currentPage: number;
    pageSize: number;

    setCurrentPage: (page: number) => void;
    setTotalCount: (count: number) => void;
    setPageSize: (size: number) => void;
    reset: () => void;
};

const usePaginationStore = create<PaginationStore>((set) => ({
    totalCount: 0,
    currentPage: 1,
    pageSize: 5,

    setCurrentPage: (page) => set({ currentPage: page }),
    setTotalCount: (count) => set({ totalCount: count }),
    setPageSize: (size) => set({ pageSize: size }),

    reset: () => set({
        totalCount: 0, 
        currentPage: 1, 
        pageSize: 5
    }),

}));

export default usePaginationStore;