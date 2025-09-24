import { useEffect,useState, } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api"

const Dashboard = () => {
    const [bookings, setBooking] = useState([])
    const navigate = useNavigate()
    useEffect(()=>{
        const fetchBookings = async()=>{
            try{
                const token = localStorage.getItem("token")
                const res = await api.get("/bookings",{
                    headers:{Authorization:`Bearer ${token}`}
                })
                setBooking([res.data? [res.data] : []])
            }catch(err){
                console.error(err)
            }
        }

        fetchBookings()
    },[])

    const handleLogout = ()=>{
        localStorage.removeItem("token")
        // window.location = "/signIn"
        navigate("/signIn")
    }

  return (
    <div>
      <h2>Welcome to your dashboard</h2>
      <button onClick={handleLogout}>Logout</button>

      <h3>Your Bookings</h3>
      {bookings.length > 0 ? (
        <ul>
          {bookings.map((b, idx) => (
            <li key={idx}>
              <strong>Date:</strong> {b.date} | <strong>Time:</strong> {b.time} |{" "}
              <strong>Notes:</strong> {b.notes}
            </li>
          ))}
        </ul>
      ) 
      :(<p>You have no bookings yet.</p>)}
    </div>
  )
}

export default Dashboard
