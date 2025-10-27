import React, { useState } from 'react';
import axios from 'axios';
import '../components/Styles/Login.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', formData); // Use hardcoded URL
            alert('Login successful!');
            navigate('/'); // Navigate to home page on success
        } catch (error) {
            const errorMessage =
                error.response?.data?.message || 'Login failed. Please check your credentials.';
            alert(errorMessage);
            toast.alert('no user')
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-box">
            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    value={formData.email}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    value={formData.password}
                    required
                />
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Logging In...' : 'Login'}
                </button>
                <span>
                    Don't have an account? <Link to="/register">Sign Up</Link>
                </span>
            </form>
        </div>
    );
}

export default Login;
