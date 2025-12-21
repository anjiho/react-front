import React from "react";
import Login from "../components/Login";
import useMemberStore from "../store/useMemberStore";
import { useLogin } from "hook/useMember";
import { getItemWithExpireTime } from "../utils/commonUtils";

const Home = () => {

    const token = getItemWithExpireTime("member-token");

    const {member, updateMember} = useMemberStore();

    const useLoginMutation = useLogin();

    const onChange = (e: any) => {
        const {value, name} = e.target;
        updateMember( { [name]:value } );
    };

    const handleEnter = (e: any) => {
        if (e.key === "Enter") {
            handleSubmit(e);
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        useLoginMutation.mutate(member);
    };

    let loginBox = null;
    const loginKaKao = () => {
        const kakaoAuthUrl = `http://localhost:8081/api/member/login/kakao`;
        loginBox = window.open(kakaoAuthUrl, "_blank", "width=800, height=600");
    };

    return (
        token ?
        <div>
            홈화면
        </div>
        : 
        <Login
            id={member.memberId}
            password={member.memberPassword}
            onChange={onChange}
            handleSubmit={handleSubmit}
            passwordKeyDown={handleEnter}
            loginKaKao={loginKaKao}
        />
    );
};

export default Home;