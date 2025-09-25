import api from "../api"
import { useNavigate,Link } from "react-router-dom";
import { useState } from "react";

function Login(){
    const[form, setForm] = useState({email:"",password:""})
    const navigate = useNavigate()
    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const res = await api.post("/auth/signIn",form)
            localStorage.setItem("token", res.data.token)
            alert("Login sucessful")
            navigate("/dashboard")// window.location = "/dashboard"
        }catch(err){
            alert(err.response?.data?.msg|| "invalid credentials")
        }
    }
    return(
        <div className="auth-container">
            <div className="auth-card">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                <input name="email" type="email" value={form.email} placeholder="enter your email here" onChange={handleChange} required />
                <input name="password" type="password" value={form.password} placeholder="Set your password" onChange={handleChange}/>
                <button type="submit">Login</button>
                </form>
                <p style={{color:"black"}}>Dont have an account? <Link to="/">SignUp</Link></p>        
            </div>
        </div>
    )
}
export default Login