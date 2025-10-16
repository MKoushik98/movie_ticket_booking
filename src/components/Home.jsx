import React from 'react'
import logo from "./Group.png";
import "./home.css";
const Home = () => {
    return (
        <div className='headers' style={{
            display: 'flex', justifyContent:'space-evenly', Background: '#09090B'
        }}>
            <div className='img'>
                <img src={logo} alt="" />
            </div>

            <div className="menu">
                <ul style={{ display: 'flex', gap: '4px' }}>
                    <li style={{ listStyle: 'none' }}>Home</li>
                    <li style={{ listStyle: 'none' }}>Movies</li>
                    <li style={{ listStyle: 'none' }}>Theaters</li>
                    <li style={{ listStyle: 'none' }}>Releases</li>
                </ul>
            </div>
            <div className='button'>
                <button>Login</button>
            </div>

        </div>
    )
}

export default Home
