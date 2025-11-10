import { message } from "antd";
import { create } from "zustand";

const useModalStore = create( (set) => ({
    modal: {
        isOpen : false,
        type : 'alert',
        title : '',
        message : '',
        onConfirm: null
    },
    showModal: ( { type = 'alert', title = '', message = '', onConfirm = null } ) => 
        set( { modal : { isOpen:true, type, title, message, onConfirm } } 

        ),
    closeModal: () => set( { modal : { isOpen:true, type:'alert', title:'', message:'', onConfirm:null } } )

}));

export default useModalStore;