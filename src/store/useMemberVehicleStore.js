import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useMemberVehicleStore = create(
    persist (
    (set) => ({

        memberVehicle : {
            vehicleId : 0,
            memberIdx : 0,
            vehicleDeliveryDay : '',
            vehicleVincode : '',
            vehicleYear : '',
            vehicleMileage : 0,
            vehicleNumber : ''
        },

        setMemberVehicle : (newMemberVehicle) => set ({memberVehicle:newMemberVehicle}),

        updateMemberVehicle : (data) => set((state) => ({
            memberVehicle : {...state.memberVehicle, ...data}
        })),
    }),
    {
        name : "member-vehicle-store",
        getStore: () => localStorage,
    }
));

export default useMemberVehicleStore;