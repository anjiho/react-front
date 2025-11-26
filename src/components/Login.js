import React from "react";

const Login = ({ id, password, onChange, loginBtn, passwordKeyDown, loginKaKao }) => {
    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="card shadow-lg p-4" style={{ width: '380px' }}>
                <h3 className="text-center mb-4 fw-bold"></h3>
                <h3 className="text-center mb-4 fw-bold">로그인</h3>

                <div className="mb-3">
                <label className="form-label">아이디</label>
                <input
                    type="text"
                    name="memberId"
                    className="form-control"
                    placeholder="아이디를 입력하세요"
                    onChange={onChange}
                    defaultValue={id}
                />
                </div>

                <div className="mb-3">
                <label className="form-label">비밀번호</label>
                <input
                    type="password"
                    name="memberPassword"
                    className="form-control"
                    placeholder="비밀번호를 입력하세요"
                    onChange={onChange}
                    defaultValue={password}
                    onKeyDown={passwordKeyDown}
                />
                </div>

                <button className="btn btn-primary w-100 mt-2" onClick={loginBtn}>
                로그인
                </button>
                <a>
                    소셜 로그인
                </a>
                <a>
                    <img src="https://i.jobkorea.kr/content/images/login/ver_1/sns_kakao_large.svg" onClick={loginKaKao}/>
                </a>
                {/* <button className="btn btn-primary w-100 mt-2" onClick={loginKaKao} >
                카카오로그인
                </button> */}

                <div className="text-center mt-3">
                <a href="/member/reg" className="text-decoration-none">
                    회원가입하기
                </a>
                </div>
            </div>
    </div>
    );
};

export default Login;