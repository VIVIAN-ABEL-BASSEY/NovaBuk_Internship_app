import { useState } from "react";
import api from "../api";
import "./BookingForm.css";

function BookingForm({ onBookingCreated }) {
  const [form, setForm] = useState({ date: "", time: "", notes: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await api.post("/bookings", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Booking created ✅");
      setForm({ date: "", time: "", notes: "" });
      onBookingCreated();
    } catch (err) {
      alert(err.response?.data?.msg || "Error creating booking ❌");
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <input
        name="time"
        type="time"
        value={form.time}
        onChange={handleChange}
        required
      />
      <textarea
        name="notes"
        value={form.notes}
        onChange={handleChange}
        placeholder="Notes (optional)"
      />
      <button type="submit">Book</button>
    </form>
  );
}

export default BookingForm;
