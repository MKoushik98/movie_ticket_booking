import React from "react";
// import "./App.css";

import Home from "./components/HomePage/Home";
import Details from "./components/DetailsPage/Details";
import SeatBooking from "./components/SeatBooking/SeatBooking";
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import MyBookings from "./components/User_Dashboard/MyBookings";
   


function App() {
 
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/seatbook" element={<SeatBooking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>}/>
          <Route path="/user/:id" element={<MyBookings/>}/>
        </Routes>
      </BrowserRouter>
      




    </>
  );
}

export default App;
