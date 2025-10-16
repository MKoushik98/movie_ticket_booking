import React, { useEffect, useState } from 'react'
import "./Home.css";
import axios from 'axios';
import Header from '../Header/Header';
import { useNavigate } from 'react-router-dom';
const Home = () => {
    const [Allmoviedetails, setAllmoviedetails] = useState([]);
    const navigate=useNavigate();
    useEffect(() => {
        axios.get('http://localhost:5000/').then((res) => {
            setAllmoviedetails(res.data);
        })
    }, []);
    return (
        <div className="container-main">
            {/* Header */}
            <div className="hero-container">
                <Header/>
                <section className="banner">
                    <div className="banner-info">
                        <span className="banner-studio">MARVEL STUDIOS</span>
                        <h1 className="banner-title">Guardians<br />of the Galaxy</h1>
                        <div className="banner-meta">
                            <span>Action</span> | <span>Adventure</span> | <span>Sci-Fi</span> | <span>2018</span> | <span>2h 36m</span>
                        </div>
                        <p className="banner-desc">
                            Action | Adventure | Sci-Fi | 2018 | 2h 36m <br />
                            In a post-apocalyptic world where cities hide in shadows and consume each other for survival, two people meet in London and try to stop a conspiracy.
                        </p>
                        <button className="explore-btn">Explore Movies</button>
                    </div>
                    <div className="banner-image">
                        {/* <img src="/images/guardians.jpg" alt="Guardians of the Galaxy" /> */}
                    </div>
                </section>
            </div>

            {/* Now Showing */}
            <section className="now-showing">
                <h2 className="section-title">Now Showing</h2>
                <div className="movie-grid">
                    {Allmoviedetails.map((res) => (
                        <div className="movie-card" onClick={()=>{navigate(`/details/${res.movie_id}`)}}>
                            <img src={res.movie_image} alt="Movie" className="movie-thumb" />
                            <div className="movie-details">
                                <h3 className="movie-title">Alita Battle Angel 4 2019</h3>
                                <div className="movie-meta">
                                    {res.movie_year} | {res.movie_gen} | {res.movie_duration}
                                </div>
                                <div className="movie-actions">
                                    <button className="buy-btn">Buy Ticket</button>
                                    <span className="movie-rating">★ 4.1 </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="show-more-btn">Show more</button>
            </section>
            {/* Trailers */}
            <section className="trailers">
                <h2 className="section-title">Trailers</h2>
                <div className="trailer-main">
                    <img src={Allmoviedetails[0]?.movie_image} alt="Main Trailer" className="trailer-image" />
                    {/* <button className="trailer-play">&#9658;</button> */}
                </div>
                <div className="trailer-list">
                    <img src={Allmoviedetails[0]?.movie_image} alt="Trailer thumb" />
                    <img src={Allmoviedetails[1]?.movie_image} alt="Trailer thumb" />
                    <img src={Allmoviedetails[2]?.movie_image} alt="Trailer thumb" />
                    <img src={Allmoviedetails[3]?.movie_image} alt="Trailer thumb" />
                </div>
            </section>
            {/* Footer */}
            <footer className="footer">
                <div className="footer-col company-info">
                    <div className="logo">QuickShow</div>
                    <p>Lorem ipsum has been the industry’s standard dummy text since the 1500s, when an unknown printer scrambled it to make a type specimen book.</p>
                    <div className="app-buttons">
                        <button><i class="bi bi-google-play" style={{ padding: '5px' }}></i>Google Play</button>
                        <button><i class="bi bi-apple" style={{ padding: '5px' }}></i>App Store</button>
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li>Home</li>
                            <li>About us</li>
                            <li>Contact us</li>
                            <li>Privacy policy</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Get in touch</h4>
                        <p>+1-234-456-7890</p>
                    </div>
                </div>
            </footer>
            <div className="footer-bottom">
                <span>Copyright 2025 © QuickShow. All rights reserved.</span>
            </div>
        </div>
    )
}

export default Home
