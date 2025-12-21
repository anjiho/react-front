import { TimeCreate } from 'types/common';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface OilChangeHistory extends TimeCreate {
    id: number;
    memberVehicleId: number;
    vehicleMileage: number;
    oilType: string;
    vehicleId: number;
};

interface OilChangeHistoryStore {
    oilChangeHistory: OilChangeHistory;
    setOilChangeHistory: (oilChangeHistory: OilChangeHistory) => void;
};

const defaultOilChangeHistory: OilChangeHistory = {
    id: 0,
    memberVehicleId: 0,
    vehicleMileage: 0,
    oilType: "",
    vehicleId: 0,
    createdAt: "",
};