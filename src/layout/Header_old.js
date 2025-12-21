import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Logout from "../components/Logout";

const Header = () => {

    const location = useLocation();

    const token = localStorage.getItem("member-token");

    const navigate = useNavigate();

    let logoutBox = null;
    const logoutKaKao = () => {
        const kakaoAuthUrl = `http://localhost:8081/api/member/logout/sns/KAKAO`;
        logoutBox = window.open(kakaoAuthUrl, "_blank", "width=800, height=600");
    }

    const logoutBtn = async () => {
      const memberToken = JSON.parse(localStorage.getItem("member-token")).value;
        const isSnsLogin = memberToken.isSnsLogin;
        const snsType = memberToken.snsType;
        if (isSnsLogin === "true") {
          if (snsType === 'KAKAO') {
            logoutKaKao();
          }
        } else {
          if (window.confirm("로그아웃 하시겠습니까?")) {
            localStorage.removeItem("member-token");

            const pathname = window.location.pathname;
            if (pathname.length === 1) {
              window.location.reload();
            } else {
              navigate('/');
            }
          } 
        }
    }

    const path = location.pathname;
    const nullHeaderPagePaths = ['/member/reg'];
    const isNullHeader = path.includes(nullHeaderPagePaths);

    return (
        // token ?
        // <header>
        //     <a href="/">홈</a>
        //     &nbsp;&nbsp;|&nbsp;&nbsp;
        //     <a href="/board">게시판</a>
        //     &nbsp;&nbsp;|&nbsp;&nbsp;
        //     <Logout
        //         logoutBtn={logoutBtn}
        //     />
        // </header>
        // :
        // <header>
        //     <a href="/">홈</a>
        //     {
        //      !isNullHeader && (
        //         <>
        //             {' | '}
        //        <a href="/member/reg">회원가입</a>
        //        </>
        //      )
        //     }   
        // </header>

        <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
        <div className="container">
          {/* 브랜드 */}
          <a className="navbar-brand fw-bold" href="/">자동차 소포품 관리 사이트</a>

          {/* 토글 버튼 (모바일용) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* 링크 */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {token ? (
                <>
                  <li className="nav-item">
                    <a className="nav-link" href="/vehicle">차량정보</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/board">게시판</a>
                  </li>
                  <li className="nav-item">
                    <Logout logoutBtn={logoutBtn} />
                  </li>
                </>
              ) : (
                <>
                  {/* {!isNullHeader && (
                    <li className="nav-item">
                      <a className="nav-link" href="/member/reg">회원가입</a>
                    </li>
                  )} */}
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
    );

};

export default Header;