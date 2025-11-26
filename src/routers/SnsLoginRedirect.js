import React from "react";
import { useSearchParams } from "react-router-dom";

const SnsLoginRedirect = () => {
    const [ searchParams, setSearchParams ] = useSearchParams();
    const memberIdx = searchParams.get('memberIdx');
    const isPass = searchParams.get('isPass');
    const snsType = searchParams.get('snsType');

    if (memberIdx !== '' && isPass === 'true') {
        let memberToken = {};
        memberToken.memberIdx = memberIdx;
        memberToken.isSnsLogin = true;
        memberToken.snsType = snsType;
        
        localStorage.setItem("member-token", JSON.stringify(memberToken));
        
        if (window.opener) {
            window.opener.location.href = '/'; // 원하는 부모 창의 경로로 변경
        }
        window.close();
    } else {
        alert('SNS로그인 실패했습니다.');
        window.close();
        return;
    }
}

export default SnsLoginRedirect;