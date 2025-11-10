import React, { useState } from "react";
import Login from "../components/Login";

const Home = () => {

    const [login, setLogin] = useState({
        id : '',
        password : ''
    });

    const {id, password} = login;

    const onChange = (e) => {
        const {value, name} = e.target;
        setLogin({
            ...login,
            [name] : value
        });
    };

    const loginBtn = async () => {
        console.log("login {}", login);
        localStorage.setItem("test-token", JSON.stringify(login));
        window.location.reload();
    }

    const token = localStorage.getItem("test-token");

    return (
        token ?
        <div>
            홈화면
        </div>
        : 
        <Login
            id={id}
            password={password}
            onChange={onChange}
            loginBtn={loginBtn}
        />
    );
};

export default Home;