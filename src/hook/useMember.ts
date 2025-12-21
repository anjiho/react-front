import { useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { login, postMember, CommonResponse, LoginParams } from "../services/member.service";
import useAuthStore from "store/useAuthStore";
import { data, useNavigate } from "react-router-dom";
import { setItemWithExpireTime } from "../utils/commonUtils";
import useMemberStore, { Member } from "store/useMemberStore";

export const useLogin = () => {

    const { updateMember } = useMemberStore();
    
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (payload: LoginParams) => login(payload),
        onSuccess: (data) => {
            const resultCode = data?data.resultCode: 999;
            if (resultCode === '904') {
                alert("아이디 또는 비밀번호가 틀립니다.");
                return;
            } else {
                const memberToken: any = {memberIdx: data.result.memberIdx};
                setItemWithExpireTime("member-token", memberToken, 50000);
                updateMember({
                    memberIdx: data.result.memberIdx
                });
                navigate('/');
            }
        },
        onError: (error, variables, context) => {
            console.log("로그인 에러가 발생되었습니다. {}", error);
        },
        onSettled: (data, error, variables, context) => {
            console.log('Mutation settled (success or failure)');
        },
    })
};

export const useCreateMember = () => {
    return useMutation({
        mutationFn: async (payload: Member) => postMember(payload),
        onSuccess: (data) => {
            console.log(data);
        },
        onError: () => {

        },
        onSettled: () => {

        }
    });
};