import React ,{useState} from 'react';
import {api} from '../services/api';


export default function Register({setPage}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleRegister = async() =>{
        const data = await api("/auth/register","POST",{name,email,password});
        if(data.success){
            alert("Registration successful, please login");
            setPage("login");
        }
        else{
            alert("Registration failed");
        }
    };

    return(
        <div>
            <h2>Register</h2>
            <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button onClick={handleRegister}>Register</button>
            <button onClick={()=>setPage("login")}>Go to Login</button>
        </div>  
    );
}

export default Register;