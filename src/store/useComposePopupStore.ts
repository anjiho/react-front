import { create } from "zustand";

interface ComposePopupState {
    isOpen: boolean;
    open: () => void;
    close: () => void;
};

const useComposePopupStore = create<ComposePopupState>((set) => ({
    isOpen: false,
    open: () => set({ isOpen: true }),
    close: () => set({ isOpen: false }),
}));

export default useComposePopupStore;