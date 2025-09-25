function BookingList({ bookings }) {
  return (
    <div className="booking-list">
      {bookings.map((booking) => (
        <div key={booking._id} className="booking-card">
          <h4>{booking.notes}</h4>
          <p><strong>Date:</strong> {booking.date}</p>
          <p><strong>Time:</strong> {booking.time}</p>
          <p><strong>Status:</strong> {booking.status || "Pending"}</p>
        </div>
      ))}
    </div>
  );
}

export default BookingList;
