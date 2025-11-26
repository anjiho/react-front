import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Post from "../components/Post";
import EmailDomainSelectbox from "../components/EmailDomainSelectbox";
import useMemberStore from '../store/useMemberStore';

const MemberReg = () => {

    const navigate = useNavigate();

    const {member, updateMember, updateAddressToMember} = useMemberStore();

    const [popup, setPopup] = useState(false);

    const [emailDomainName, setEmailDomainName] = useState();

    const [emailDomainDisabled, setEmailDomainDisabled] = useState(false);

    const [isDuplicateIdCheck, setIsDuplicateIdCheck] = useState(false);

    const [touched, setTouched] = useState({
        idTouched : false,
        nameTouched : false,
        passwordTouched : false,
        rePasswordTouched : false,
        zipcodeTouched : false,
        addressDetailTouched : false,
        emailTouched: false,
        phoneNumberTouched: false
    });

    const handleBlur = (field) => {
        setTouched( (prev) => ({ ...prev, [field] : true }) )
    };

    const idInput = useRef(null);
    const nameInput = useRef(null);
    const passwordInput = useRef(null);
    const rePasswordInput = useRef(null);
    const zipcodeInput = useRef(null);
    const addressDetailInput = useRef(null);
    const emailInput = useRef(null);
    const emailDomainInput = useRef(null);
    const phoneNumberInput = useRef(null);

    const onChange = (e) => {
        const { name, value } = e.target;
        updateMember({ [name]: value })
    };

    //아이디 중복확인 함수
    const checkDuplicate = () => {
        api.get('/api/member/check-duplicate-memberid/'+ member.memberId)
            .then(res => {
                if (res.status === 200) {
                    if (res.data.message === "success") {
                        alert("사용 가능한 아이디 입니다.");
                        nameInput.current.focus();
                        setIsDuplicateIdCheck(true);                
                    }
                    if (res.data.message === "duplicated") {
                        alert("사용할 수 없는 아이디 입니다. 다른 아아디를 입력하세요.");
                        idInput.current.focus();
                        return;
                    }
                }
            })
            .catch(err => console.log(err))
        
    };
    

    const handleComplete = () => {
        setPopup(true);
    };

    const regMember = async () => {
        if (!idInput.current.value) {
            idInput.current.focus();
            return;
        }
        if (!passwordInput.current.value) {
            passwordInput.current.focus();
            return;
        }

        member.emailAddress = member.email + '@' + emailDomainName;
        console.log(member);
        if (!checkEmail(member.emailAddress)) {
            alert("이메일 형식이 틀렸습니다.");
            return;
        }

        if (!isDuplicateIdCheck) {
            alert("ID 중복확인을 하세요.");
            idInput.current.focus();
            return;
        }

        await api.post('/api/member/register', member)
            .then(res => {
                console.log(res);
                if (res.status === 200) {
                    if (res.data.memberIdx > 0) {
                        alert("회원가입이 완료되었습니다. 메인화면으로 이동합니다.");
                        navigate('/');
                    } else {
                        if (res.data === "member_unique error") {
                            alert("이미 가입된 회원입니다. 다른 아이디 또는 핸드폰번호를 사용하세요.");
                            return;
                        }
                    }
                    
                }
            })
            .catch(err => {
                console.error(err);
                alert("알수없는 에러발생.");
            })
    };

    const emailRegEx = /^[A-Za-z0-9]([-_.]?[A-Za-z0-9])*@[A-Za-z0-9]([-_.]?[A-Za-z0-9])*\.[A-Za-z]{2,3}$/i;
    const checkEmail = (email) => {
        if (email) {
            return emailRegEx.test(email);
        }
    };

    return (
        // <div>
        //     <p>회원가입</p>
        //     <div>
        //         ID : <input type="text" name="memberId" value={member.memberId} onChange={onChange} ref={idInput} onBlur={() => handleBlur("idTouched") }></input>
        //         <button onClick={checkDuplicate}>중복확인</button>
        //         {
        //             touched.idTouched && member.memberId.trim() === "" && (
        //                 <span className="span-red">아이디를 입력하세요.</span>
        //         )}
        //     </div>
        //     <div>
        //         이름 : <input type="text" name="memberName" value={member.memberName} onChange={onChange} ref={nameInput} onBlur={() => handleBlur("nameTouched") }></input>
        //         {
        //             touched.nameTouched && member.memberName.trim() === "" && (
        //                 <span className="span-red">이름을 입력하세요.</span>
        //         )}
        //     </div>
        //     <div>
        //         패스워드 : <input type="password" name="memberPassword" value={member.memberPassword} onChange={onChange} ref={passwordInput} onBlur={() => handleBlur("passwordTouched") }></input>
        //         {
        //             touched.passwordTouched && member.memberPassword.trim() === "" && (
        //                 <span className="span-red">패스워드를 입력하세요.</span>
        //         )}
        //     </div>
        //     <div>
        //         패스워드 확인 : <input type="password" name="rePassword" value={member.rePassword} onChange={onChange} ref={rePasswordInput} onBlur={() => handleBlur("rePasswordTouched") }></input>
        //         {
        //             touched.rePasswordTouched && member.rePassword.trim() === "" && (
        //                 <span className="span-red">패스워드 확인을 입력하세요.</span>
        //         )}
        //         {
        //             member.rePassword.trim() !== "" && member.memberPassword.trim() !== member.rePassword.trim() && (
        //                 <span className="span-red">패스워드가 틀립니다. 다시 입력하세요.</span>
        //         )}
        //     </div>
        //     <div>
        //         우편번호 : <input type="text" name="zipcode" value={member.zipcode} onClick={handleComplete} onFocus={handleComplete} ref={zipcodeInput} onBlur={() => handleBlur("zipcodeTouched")}></input>
        //             {popup && 
        //                 <Post 
        //                     setcompany={(data) => {
        //                         updateAddressToMember(data);
        //                     }}
        //                     onClose={() => setPopup(false)}
        //                 />
        //             }
        //             {
        //                 touched.zipcodeTouched && member.zipcode.trim() === "" && (
        //                     <span className="span-red">우편번호를 입력하세요</span>
        //             )}
        //     </div>
        //     <div>
        //         주소 : <input type="text" name="address" value={member.address} style={{ width : 500 }}/>
        //     </div>
        //     <div>
        //         상세주소 : <input type="text" name="addressDetail" style={{ width : 500 }} value={member.addressDetail} onChange={onChange} ref={addressDetailInput} onBlur={() => handleBlur("addressDetailTouched")}/>
        //         {
        //         touched.addressDetailTouched && member.addressDetail === "" && (
        //             <span className="span-red">상제주소를 입력하세요</span>
        //         )}
        //     </div>
        //     <div>
        //         이메일 : <input type="text" name="email" style={{ width : 200 }} onChange={onChange} ref={emailInput} onBlur={() => handleBlur("emailTouched")}/>
        //         @
        //         {
        //             emailDomainDisabled && (
        //                 <input type="text" name="emailDomain" value={member.emailDomain} style={{ width : 200 }}/>
        //             )
        //         }
        //         <EmailDomainSelectbox setEmailDomainDisabled={setEmailDomainDisabled} setEmailDomainName={setEmailDomainName} />
        //     </div>
        //     <div>
        //         핸드폰번호 : <input type="text" name="phoneNumber" placeholder="-없이 입력하세요" value={member.phoneNumber} onChange={onChange} style={{ width : 200 }} ref={phoneNumberInput} onBlur={() => handleBlur("phoneNumberTouched")}/>
        //     </div>
        //     <div>
        //         <button className="btn btn-primary" onClick={regMember}>회원가입</button>
        //     </div>
        // </div>

        <div className="container mt-5">
        <div className="card shadow-sm p-4">
            <h3 className="mb-4">회원가입</h3>

            {/* ID */}
            <div className="mb-3 row align-items-center">
            <label className="col-sm-2 col-form-label">ID</label>
            <div className="col-sm-5 d-flex flex-column">
                <div className="d-flex">
                    <input
                    type="text"
                    className="form-control me-2"
                    name="memberId"
                    value={member.memberId}
                    onChange={onChange}
                    onBlur={() => handleBlur("idTouched")}
                    ref={idInput}
                    />
                    <button className="btn btn-outline-secondary" onClick={checkDuplicate}>중복확인</button>
                </div>
                {touched.idTouched && member.memberId.trim() === "" && (
                    <div className="text-danger mt-1">아이디를 입력하세요.</div>
                )}
                </div>
            </div>

            {/* 이름 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">이름</label>
            <div className="col-sm-5">
                <input
                type="text"
                className="form-control"
                name="memberName"
                value={member.memberName}
                onChange={onChange}
                onBlur={() => handleBlur("nameTouched")}
                ref={nameInput}
                />
                {touched.nameTouched && member.memberName.trim() === "" && (
                <div className="text-danger mt-1">이름을 입력하세요.</div>
                )}
            </div>
            </div>

            {/* 비밀번호 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">패스워드</label>
            <div className="col-sm-5">
                <input
                type="password"
                className="form-control"
                name="memberPassword"
                value={member.memberPassword}
                onChange={onChange}
                onBlur={() => handleBlur("passwordTouched")}
                ref={passwordInput}
                />
                {touched.passwordTouched && member.memberPassword.trim() === "" && (
                <div className="text-danger mt-1">패스워드를 입력하세요.</div>
                )}
            </div>
            </div>

            {/* 비밀번호 확인 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">패스워드 확인</label>
            <div className="col-sm-5">
                <input
                type="password"
                className="form-control"
                name="rePassword"
                value={member.rePassword}
                onChange={onChange}
                onBlur={() => handleBlur("rePasswordTouched")}
                ref={rePasswordInput}
                />
                {touched.rePasswordTouched && member.rePassword.trim() === "" && (
                <div className="text-danger mt-1">패스워드 확인을 입력하세요.</div>
                )}
                {member.rePassword.trim() !== "" && member.memberPassword.trim() !== member.rePassword.trim() && (
                <div className="text-danger mt-1">패스워드가 틀립니다. 다시 입력하세요.</div>
                )}
            </div>
            </div>

            {/* 우편번호 & 주소 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">우편번호</label>
            <div className="col-sm-5">
                <input
                type="text"
                className="form-control mb-1"
                name="zipcode"
                value={member.zipcode}
                onClick={handleComplete}
                onFocus={handleComplete}
                onBlur={() => handleBlur("zipcodeTouched")}
                />
                {popup && 
                <Post 
                    setcompany={(data) => updateAddressToMember(data)}
                    onClose={() => setPopup(false)}
                />
                }
                {touched.zipcodeTouched && member.zipcode.trim() === "" && (
                <div className="text-danger mt-1">우편번호를 입력하세요.</div>
                )}
            </div>
            </div>

            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">주소</label>
            <div className="col-sm-5">
                <input
                type="text"
                className="form-control"
                name="address"
                value={member.address}
                readOnly
                />
            </div>
            </div>

            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">상세주소</label>
            <div className="col-sm-5">
                <input
                type="text"
                className="form-control"
                name="addressDetail"
                value={member.addressDetail}
                onChange={onChange}
                onBlur={() => handleBlur("addressDetailTouched")}
                />
                {touched.addressDetailTouched && member.addressDetail === "" && (
                <div className="text-danger mt-1">상세주소를 입력하세요.</div>
                )}
            </div>
            </div>

            {/* 이메일 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">이메일</label>
            <div className="col-sm-5 d-flex align-items-center">
                <input
                type="text"
                className="form-control me-2"
                name="email"
                onChange={onChange}
                onBlur={() => handleBlur("emailTouched")}
                />
                <span className="mx-1">@</span>
                {emailDomainDisabled ? (
                <input
                    type="text"
                    className="form-control me-2"
                    name="emailDomain"
                    value={member.emailDomain}
                />
                ) : null}
                <EmailDomainSelectbox
                setEmailDomainDisabled={setEmailDomainDisabled}
                setEmailDomainName={setEmailDomainName}
                />
            </div>
            </div>

            {/* 핸드폰 */}
            <div className="mb-3 row">
            <label className="col-sm-2 col-form-label">핸드폰번호</label>
            <div className="col-sm-5">
                <input
                type="text"
                className="form-control"
                name="phoneNumber"
                placeholder="-없이 입력하세요"
                value={member.phoneNumber}
                onChange={onChange}
                onBlur={() => handleBlur("phoneNumberTouched")}
                />
            </div>
            </div>

            {/* 회원가입 버튼 */}
            <div className="text-center mt-4">
                <button className="btn btn-primary btn-lg" onClick={regMember}>회원가입</button>
            </div>
        </div>
    </div>
        
    );
};

export default MemberReg;