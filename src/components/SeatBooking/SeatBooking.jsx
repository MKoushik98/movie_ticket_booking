import React, { useState } from "react";
// import "./SeatBookingWithShowtime.css";
import "./SeatBooking.css"
import Header from "../Header/Header";
const SeatBookingWithShowtime = () => {
  const rows = 5;
  const cols = 8;

  const showTimes = ["10:00 AM", "1:30 PM", "6:00 PM", "9:00 PM"];
  const [selectedTime, setSelectedTime] = useState(null);

  // Generate seats
  const initialSeats = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      status: Math.random() < 0.2 ? "occupied" : "available",
    }))
  );

  const [seats, setSeats] = useState(initialSeats);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (row, col) => {
    setSeats(prev =>
      prev.map((r, rIndex) =>
        r.map((seat, cIndex) => {
          if (rIndex === row && cIndex === col && seat.status !== "occupied") {
            const newStatus = seat.status === "selected" ? "available" : "selected";

            if (newStatus === "selected") {
              setSelectedSeats(prev => [...prev, `Row ${row + 1} Seat ${col + 1}`]);
            } else {
              setSelectedSeats(prev =>
                prev.filter(s => s !== `Row ${row + 1} Seat ${col + 1}`)
              );
            }

            return { ...seat, status: newStatus };
          }
          return seat;
        })
      )
    );
  };

  const handleBook = () => {
    if (!selectedTime) {
      alert("Please select a showtime!");
      return;
    }
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat!");
      return;
    }
    alert(
      `🎫 Booking confirmed for ${selectedTime} at seats: ${selectedSeats.join(", ")}`
    );
  };

  return (
    <>
    <Header/>
    <div className="seat-booking-container" style={{background:'#09090B'}}>
      <h2>Book Your Seats</h2>
      <div className="booking-dashboard">
        {/* Left: Showtimes */}
        <div className="showtime-panel">
          <h3>Select Showtime</h3>
          {showTimes.map((time, idx) => (
            <div
              key={idx}
              className={`showtime ${selectedTime === time ? "selected" : ""}`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </div>
          ))}
        </div>

        {/* Right: Seats */}
        <div className="seats-panel">
          {/* <div className="screen">SCREEN</div> */}
          <div className="seat-grid">
            {seats.map((row, rowIndex) =>
              row.map((seat, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`seat ${seat.status}`}
                  onClick={() => toggleSeat(rowIndex, colIndex)}
                ></div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        <div><div className="seat available"></div> Available</div>
        <div><div className="seat selected"></div> Selected</div>
        <div><div className="seat occupied"></div> Occupied</div>
      </div>

      <button className="book-btn" onClick={handleBook}>Procced to checkout <i class="bi bi-arrow-right"></i></button>
    </div>
    </>
  );
};

export default SeatBookingWithShowtime;
