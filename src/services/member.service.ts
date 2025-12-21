import api from "api";
import useMemberStore, { Member } from "store/useMemberStore"; 

export interface CommonResponse {
    resultCode: number;
    result: object;
}

export interface LoginParams {
    memberId: string;
    memberPassword: string;
};

export const login = async (params: LoginParams) => {
    const res = await api.post('/api/member/login', params);
    return res.data;
}

export const postMember = async (member:Member) => {
    const res = await api.post('/api/member/reg', member);
    return res.data;
}