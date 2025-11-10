import React, { useEffect, useState } from "react";

const EmailDomainSelectbox = ({ setEmailDomainDisabled, setEmailDomainName }) => {

    const handleChange = (e) => {
        const value = e.target.value;
        if (value === "direct") {
            setEmailDomainDisabled(true);
        } else {
            setEmailDomainName(value);
            setEmailDomainDisabled(false);
        }
        
    }

    return (
            <select name="emailDomainSelectbox" className="form-select" onChange={handleChange}>
                <option value="null">도메인 선택</option>
                <option value="gmail.com">gmail.com</option>
                <option value="naver.com">naver.com</option>
                <option value="daum.net">hanmail.net</option>
                <option value="direct">직접입력</option>
            </select>
            
    )
}

export default EmailDomainSelectbox;