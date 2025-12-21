import { create } from "zustand";

interface AuthState {
    user: any;
    token: any;
    setUser: (user: any) => void;
    setToken: (token: any) => void;
    logout: () => void;
}

const useAuthStore = create<AuthState> ((set) => ({
    user: null,
    token: null,

    setUser: (user: any) => set({ user }),

    setToken: (token: any) => set({ token }),

    logout: () => 
        set({
            user: null,
            token: null,
        }),
}));

export default useAuthStore;