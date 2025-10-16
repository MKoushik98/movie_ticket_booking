import React, { useState, useRef, useEffect } from "react";
import "./details.css";
import { FaHeart, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import axios from "axios";
import Header from "../Header/Header";
import { useNavigate, useParams } from "react-router-dom";

const Details = () => {
  const [Allmoviedetails, setAllmoviedetails] = useState([]);
  const [showMovie, setShowMovie] = useState({});
  const [selectedDay, setSelectedDay] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isFav, setIsFav] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const sliderRef = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/")
      .then(res => setAllmoviedetails(res.data))
      .catch(err => console.log(err));

    axios.get(`http://localhost:5000/${id}`)
      .then(res => setShowMovie(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const toggleFavorite = () => setIsFav(prev => !prev);

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
      dateNum: date.getDate(),
    };
  });

  const scrollLeft = () => sliderRef.current.scrollBy({ left: -150, behavior: "smooth" });
  const scrollRight = () => sliderRef.current.scrollBy({ left: 150, behavior: "smooth" });

  const handleBookNow = () => {
    const selected = days[selectedDay];
    alert(`🎬 Booking confirmed for ${selected.dayName}, ${selected.dateNum}!`);
  };

  const handleShowMore = () => setVisibleCount(Allmoviedetails.length);

  // Function to convert any YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    if (!url) return "";
    let videoId = "";

    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1].split("&")[0];
    } else {
      return url; // already embed or invalid
    }

    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  };

  if (!showMovie || Object.keys(showMovie).length === 0) {
    return <div>Loading movie details...</div>;
  }

  return (
    <div className="container-main">
      <Header />

      {/* Movie Details */}
      <div className="details">
        <div className="movie-img-title">
          <div>
            <img src={showMovie.movie_image} alt="" />
          </div>
          <div>
            <h2>{showMovie.movie_name}</h2>
            <span>
              <span style={{ color: '#F84565' }}>★ </span>4.1 IMDb Rating
            </span>
            <p>{showMovie.movie_desc}</p>
            {showMovie.movie_trailer_link && (
              <button onClick={() => setShowTrailer(true)}>
                <i className="bi bi-play-circle" style={{ padding: '5px' }}></i> Watch Trailer
              </button>
            )}
            <button style={{ background: '#F84565' }} onClick={() => navigate("/login")}>
              Buy Tickets
            </button>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && showMovie.movie_trailer_link && (
        <div className="trailer-modal" onClick={() => setShowTrailer(false)}>
          <div className="trailer-content" onClick={e => e.stopPropagation()}>
            <button className="close-trailer" onClick={() => setShowTrailer(false)}>✖</button>
            <iframe
              width="800"
              height="450"
              src={getEmbedUrl(showMovie.movie_trailer_link)}
              title={showMovie.movie_name + " Trailer"}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Day Slider */}
      <div className="day-slider-container">
        <h2>Select a Day for Your Movie 🎟️</h2>
        <div className="slider-wrapper">
          <button className="arrow-btn left" onClick={scrollLeft}><FaArrowLeft /></button>
          <div className="day-slider" ref={sliderRef}>
            {days.map((d, index) => (
              <div
                key={index}
                className={`day ${selectedDay === index ? "active" : ""}`}
                onClick={() => setSelectedDay(index)}
              >
                <span>{d.dayName}</span>
                <strong>{d.dateNum}</strong>
              </div>
            ))}
          </div>
          <button className="arrow-btn right" onClick={scrollRight}><FaArrowRight /></button>
        </div>
        <button className="book-btn" onClick={handleBookNow}>Book Now</button>
      </div>

      {/* Now Showing */}
      <section className="now-showing">
        <div className="movie-grid">
          {Allmoviedetails.slice(0, visibleCount).map((res, index) => (
            <div className="movie-card" key={index}>
              <img src={res.movie_image} alt="Movie" className="movie-thumb" />
              <div className="movie-details">
                <h3 className="movie-title">{res.movie_name}</h3>
                <div className="movie-meta">
                  {res.movie_year} | {res.movie_gen} | {res.movie_duration}
                </div>
                <div className="movie-actions">
                  <button className="buy-btn">Buy Ticket</button>
                  <span className="movie-rating">★ 4.1</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {visibleCount < Allmoviedetails.length && (
          <button className="show-more-btn" onClick={handleShowMore}>Show More</button>
        )}
      </section>
    </div>
  );
};

export default Details;
