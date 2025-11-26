import React from "react";

const SnsLogoutRedirect = () => {
    
    localStorage.removeItem("member-token");

    if (window.opener) {
            window.opener.location.href = '/'; // 원하는 부모 창의 경로로 변경
        }
        window.close();
}

export default SnsLogoutRedirect;