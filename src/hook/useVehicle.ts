import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { fetchVehicles, Vehicle } from "../services/vehicle.service";

export const useVehiclesBySearch = (companyId: number, vehicleType: string, vehicleFuelType: string, vehicleWheelType: string, options?: UseQueryOptions<Vehicle[]>) => {
    return useQuery<Vehicle[]>({
        queryKey: ["useVehiclesBySearch"],
        queryFn: async () => {
            return fetchVehicles(companyId, vehicleType, vehicleFuelType, vehicleWheelType);
        },
        enabled: false,
        staleTime: Infinity,       // 영원히 fresh → 새로고침해도 refetch 안 함
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
        ...options,
    })
}

