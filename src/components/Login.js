import React from "react";

const Login = ({ id, password, onChange, loginBtn }) => {
    return (
        <div className="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-lg mt-10">
            ID : <input type="text" name="id" onChange={onChange} defaultValue={id}/>
            <br/>
            PASS : <input type="password" name="password" onChange={onChange} defaultValue={password}/>
            <br/>
            <button onClick={loginBtn}>로그인</button>
        </div>
    );
};

export default Login;