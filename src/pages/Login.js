import React ,{useState} from 'react';
import {api} from '../services/api';

function Login({setPage}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async() =>{
        const data = await api("/auth/login","POST",{email,password});
        if(data.token){
            localStorage.setItem("token",data.token);
            localStorage.setItem("userId",data.userId);
            setPage("dashboard");
        }
        else
        {
            alert("Login failed");
        }
    };

    return(
        <div>
            <h2>Login</h2>
            <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <button onClick={()=>setPage("register")}>Go to Register</button>
        </div>
    );
}

export default Login;