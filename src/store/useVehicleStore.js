import { data } from "react-router-dom";
import { create } from "zustand";

const useVehicleStore = create((set) => ({
    
    vehicle : {
        id : 0,
        vehicleCompanyId : '',
        vehicleName : '',
        vehicleType : 0,
        vehicleFuelType : 0,
        vehicleWheelType : 0,
        vehicleSegmemt : ''
    },

    setVehicle : (newVehicle) => set ({vehicle:newVehicle}),

    updateVehicle : (data) => set((state) => ({
        vehicle : {...state.vehicle, ...data}
    })),

}));

export default useVehicleStore;