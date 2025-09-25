import { useState } from "react"
import api from "../api"
import "./SignUp.css"
import { Navigate, Link } from "react-router-dom"

const Signup = ()=>{
    const [form, setForm] = useState({name:"",email:"",password:""})
    const handleChange = (e)=>{
        setForm({...form, [e.target.name]:e.target.value})
    }
    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const res = await api.post("/auth/signUp", form)
            localStorage.setItem("token",res.data.token)
            alert("Signup sucessful")
            window.location = "/dashboard"
        }catch(err){
            // console.error(err.msg)
            alert(err.response?.data?.msg || "Error signing up")
        }
    }
    return (
    <div  className="auth-container">  
      <div className="auth-card">
        <h2>Signup</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit">Signup</button>
        </form>
        <p style={{color:"black"}}>Already have an account? <Link to="/signIn"> SignIn</Link></p>
      </div>
    </div>
  );
}

export default Signup
