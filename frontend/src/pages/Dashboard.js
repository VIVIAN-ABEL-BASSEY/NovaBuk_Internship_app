import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import BookingForm from "../components/BookingForm";
import BookingList from "../components/BookingList";
import "./Dashboard.css";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate()

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data || []);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    // window.location = "/signIn";
    navigate("/signIn")
  };

  return (
    <div className={`dashboard-container ${showForm ? "form-mode" : "dashboard-mode"}`}>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Dashboard</h2>
        <div className="nav-actions">
          {showForm ? (
            <button className="close-btn" onClick={() => setShowForm(false)}>
              View booked Consultation
            </button>
          ) : (
            <button className="book-btn" onClick={() => setShowForm(true)}>
              Book Consultation
            </button>
          )}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Main Section */}
      <div className="booking-section">
        {showForm ? (
          <>
            <h3>Book a Consultation</h3>
            <BookingForm onBookingCreated={fetchBookings} />
          </>
        ) : (
          <>
            <h3>Your established Consultations</h3>
            {bookings.length === 0 ? <div className="no-booking-card"><p>You have no Consultation booked yet</p> </div> : <BookingList bookings={bookings} />}
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
