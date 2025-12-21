import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface Member {
    memberIdx: number,
    memberId: string,
    memberName: string,
    memberPassword: string,
    rePassword: string,
    email: string,
    emailDomain : string,
    zipcode : string,
    address : string,
    addressDetail : string,
    phoneNumber : string,
    emailAddress: string,
};

interface MemberStore {
    member: Member;
    setMember: (member: Member) => void;
    updateMember: (data: Partial<Member>) => void;
    updateAddressToMember: (data: {zipcode: string, address: string}) => void;
};

const defaultMember: Member = {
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
    phoneNumber : '',
    emailAddress: ''
};

const useMemberStore = create<MemberStore>()(
    persist (
        (set) => ({
            member: defaultMember,

            setMember: (newMember) => set({ member: newMember }),

            updateMember: (data) => set((state) => ({
                member: { ...state.member, ...data }
            })),

            // 주소 업데이트 전용 함수
            updateAddressToMember: (data: { zipcode: any; address: any; }) =>
                set((state: { member: any; }) => ({
                    member: {
                        ...state.member,
                        zipcode: data.zipcode,
                        address: data.address
                    },
                })),
        }),
        {
            name: "member-store",
            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                member: {
                    ...state.member,

                    memberId: undefined,
                    memberPassword: undefined,
                    rePassword: undefined,
                }
            })
        }
    )
)

export default useMemberStore