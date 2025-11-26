import { create } from "zustand";

const useMemberStore = create((set) => ({
    //상태 정의
    member : {
        memberIdx: 0,
        memberId: '',
        memberName: '',
        memberPassword: '',
        rePassword: '',
        email: '',
        emailDomain : '',
        zipcode : '',
        address : '',
        addressDetail : '',
        phoneNumber : ''
    },

    //전체 상태 변경
    setMember : (newMember) => set ({ member: newMember }),

    // 부분 업데이트 (기존 값 유지)
    updateMember : (data) => set((state) => ({
        member: { ...state.member, ...data},
    })),

    // 주소 업데이트 전용 함수
    updateAddressToMember: (data) =>
        set((state) => ({
            member: {
                ...state.member,
                zipcode: data.zipcode,
                address: data.address
            },
        })),

}));

export default useMemberStore