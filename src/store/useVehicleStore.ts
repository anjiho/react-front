import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface Vehicle {
    id : number,
    vehicleCompanyId : number,
    vehicleName : string,
    vehicleType : string,
    vehicleFuelType : string,
    vehicleWheelType : string,
    vehicleSegmemt : string
}

interface VehicleStore {
    vehicle: Vehicle;
    setVehicle: (vehicle: Vehicle) => void;
    updateVehicle: (data : Partial<Vehicle>) => void;
}

const defaultVehicle: Vehicle = {
    id : 0,
    vehicleCompanyId : 0,
    vehicleName : '',
    vehicleType : '',
    vehicleFuelType : '',
    vehicleWheelType : '',
    vehicleSegmemt : ''
}

const useVehicleStore = create<VehicleStore>()(
    // persist (
        (set) => ({
                vehicle: defaultVehicle,

                setVehicle: (newVehicle) => set({ vehicle: newVehicle }),

                updateVehicle: (data) => set((state) => ({
                    vehicle: { ...state.vehicle, ...data }
                })),
        })
        // ,
        // {
        //     name: "vehicle-storage",
        //     storage: createJSONStorage(() => localStorage),
        // }
    // )
);

export default useVehicleStore;