import React  from "react";

const Logout = ({ logoutBtn }) => {
    return (
            <a className="nav-link" onClick={logoutBtn}>로그아웃</a>
    );
};

export default Logout;