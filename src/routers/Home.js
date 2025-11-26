import React, { useState } from "react";
import Login from "../components/Login";
import api from '../api.js';
import useMemberStore from "../store/useMemberStore.js";

const Home = () => {

    const {member, updateMember} = useMemberStore();

    const onChange = (e) => {
        const {value, name} = e.target;
        updateMember( { [name]:value } );
    };

    const handleEnter = (e) => {
        if (e.key === "Enter") {
            loginBtn();
        }
    }

    const loginBtn = async () => {
        console.log("login {}", member);
        
        api.post('/api/member/login', member)
            .then((res) => {
                console.log(res);
                if (res.status === 200) {
                    const resultCode = res.data.resultCode;
                    if (resultCode === '904') {
                        alert("아이디 또는 비밀번호가 틀립니다.");
                        return;
                    } else {
                        const memberIdx = res.data.result.memberIdx;
                        const memberToken = {
                            memberIdx: memberIdx
                        };
                        localStorage.setItem("member-token", JSON.stringify(memberToken));
                        window.location.reload();
                    }
                }
            })
            .catch((err) => {
                console.log('error {}', err);
                alert("에러가 발생되었습니다. 관라자에게 문의하세요.");
            });
    }

    const token = localStorage.getItem("member-token");

    let loginBox = null;
    const loginKaKao = () => {
        const kakaoAuthUrl = `http://localhost:8081/api/member/login/kakao`;
        loginBox = window.open(kakaoAuthUrl, "_blank", "width=800, height=600");
    }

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
            loginBtn={loginBtn}
            passwordKeyDown={handleEnter}
            loginKaKao={loginKaKao}
        />
    );
};

export default Home;