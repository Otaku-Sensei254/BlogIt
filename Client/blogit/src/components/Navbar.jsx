import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Styles/Navbar.css';
import Logo from '../assets/Logo.svg';

const Navbar = () => {
  const [username, setUsername] = useState(null); // State to store username
  const [error, setError] = useState(null); // State for error handling
  const navigate = useNavigate();

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('token'); // Retrieve the token from localStorage

      if (!token) {
        console.log('No token found');
        return;
      }

      try {
        // Fetch user data using the token
        const response = await axios.get('http://localhost:5000/api/auth/user', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsername(response.data.username); // Set the username
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Failed to fetch user data. Please log in again.');
        setUsername(null);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token'); // Remove the token on logout
    setUsername(null); // Clear username state
    navigate('/login'); // Redirect to login page
  };

  return (
    <div className="Navbar">
      <div className="container">
        <div className="logo">
          <Link to="/">
            <img src={Logo} alt="Logo" className="logo-pic" />
          </Link>
        </div>
        <div className="links">
          <Link to="/?group=tech" className="link">
            <span>Tech</span>
          </Link>
          <Link to="/?group=food" className="link">
            <span>Food</span>
          </Link>
          <Link to="/?group=business" className="link">
            <span>Business</span>
          </Link>
          <Link to="/?group=drama" className="link">
            <span>Drama</span>
          </Link>
          <Link to="/?group=science" className="link">
            <span>Science</span>
          </Link>
          <Link to="/?group=design" className="link">
            <span>Design</span>
          </Link>

          {error && <span className="error">{error}</span>} {/* Display error message */}

          {username ? (
            <>
              <span className="username">Hello, {username}</span>
              <span className="logout" onClick={handleLogout}>
                Logout
              </span>
              <span className="create">
                <Link to="/create-post" className="link">
                  Create
                </Link>
              </span>
            </>
          ) : (
            <Link to="/login" className="link">
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
