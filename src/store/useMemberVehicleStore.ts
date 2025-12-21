import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface MemberVehicle {
    id: number;
    vehicleId: number;
    memberIdx: number;
    vehicleDeliveryDay: string;
    vehicleVincode: string;
    vehicleYear: string;
    vehicleMileage: number;
    vehicleNumber: string;
    vehicleName: string;
};

interface MemberVehicleStore {
    memberVehicle: MemberVehicle;
    setMemberVehicle: (vehicle: MemberVehicle) => void;
    updateMemberVehicle: (data: Partial<MemberVehicle>) => void;
};

// 3) 초기값
const defaultMemberVehicle: MemberVehicle = {
    id: 0,
    vehicleId: 0,
    memberIdx: 0,
    vehicleDeliveryDay: "",
    vehicleVincode: "",
    vehicleYear: "",
    vehicleMileage: 0,
    vehicleNumber: "",
    vehicleName: "",
};

const useMemberVehicleStore = create<MemberVehicleStore>()(
    persist (
    (set) => ({
        memberVehicle : defaultMemberVehicle,

        setMemberVehicle : (newMemberVehicle) => set ({ memberVehicle: newMemberVehicle }),

        updateMemberVehicle : (data) => set((state) => ({
            memberVehicle : { ...state.memberVehicle, ...data }
        })),
    }),
    {
        name : "member-vehicle-store",
        // 2. getStore 대신 storage 사용 및 createJSONStorage로 감싸기
        storage: createJSONStorage(() => localStorage),
    }
));

export default useMemberVehicleStore;