import { useState } from "react"
import api from "../api"
import { Navigate } from "react-router-dom"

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
    <div>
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
    </div>
  );
}

export default Signup
