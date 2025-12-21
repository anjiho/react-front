import { message } from "antd";
import { create } from "zustand";

// 1) onConfirm 타입 정의
export type ConfirmHandler = (() => void) | null;

export interface Modal {
    isOpen : boolean,
    type : "alert" | string,
    title : string,
    message : string,
    onConfirm: ConfirmHandler
}

interface ModalStore {
    modal: Modal;
    showModal: (pros: Partial<Omit<Modal, "isOpen">>) => void;
    closeModal: () => void;
}

const defaultModal: Modal = {
    isOpen: false,
    type: "alert",
    title: "",
    message: "",
    onConfirm: null
}

const useModalStore = create<ModalStore>((set) => ({
    modal: defaultModal,

    showModal: ( { type = 'alert', title = '', message = '', onConfirm = null } ) => 
        set({
             modal : { isOpen:true, type, title, message, onConfirm },
        }),
    closeModal: () => set({
        modal: {
            ...defaultModal,
            isOpen: false
        }
    })
}));

export default useModalStore;