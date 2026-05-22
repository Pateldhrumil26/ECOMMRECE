// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import "../css/Register.css";

// const Register = () => {
//   const [email, setEmail] = useState('');
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     if (!email || !username || !password) {
//       setMessage('All fields are required');
//       return;
//     }

//     try {
//       const res = await axios.post('http://localhost:5000/api/user/register', {
//         email,
//         username,
//         password,
//       });

//       // Extract values returned from backend
//       const token = res.data.token;
//       const role = res.data.role;

//       // Save token and role
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);

//       setMessage('Registration successful!');

//       // Redirect to login page
//       navigate('/');

//     } catch (error) {
//       setMessage(error.response?.data?.message || 'Something went wrong');
//     }
//   };

//   return (
//     <div className="form-container">
//       <form onSubmit={handleRegister} className="form-box">
//         <h2>Register</h2>

//         {message && <p className="message">{message}</p>}

//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button type="submit">Register</button>

//         <p className="form-footer">
//           Already have an account? <span onClick={() => navigate('/')}>Login</span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Register;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import "../css/Register.css";

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Register = () => {

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const handleRegister = async (e) => {

    e.preventDefault();

    if (!email || !username || !password) {
      setMessage('All fields are required');
      return;
    }

    try {

      const res = await axios.post(
        'http://localhost:5000/api/user/register',
        {
          email,
          username,
          password,
        }
      );

      const token = res.data.token;
      const role = res.data.role;

      // Save token and role
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      setMessage('Registration successful!');

      // Redirect
      navigate('/');

    } catch (error) {

      setMessage(
        error.response?.data?.message || 'Something went wrong'
      );

    }
  };

  return (
    <>

      {/* Navbar */}
      <Navbar />

      {/* Register Form */}
      <div className="form-container">

        <form
          onSubmit={handleRegister}
          className="form-box"
        >

          <h2>Register</h2>

          {message && (
            <p className="message">
              {message}
            </p>
          )}

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Register
          </button>

          <p className="form-footer">

            Already have an account?

            <span onClick={() => navigate('/')}>
              Login
            </span>

          </p>

        </form>

      </div>

      {/* Footer */}
      <Footer />

    </>
  );
};

export default Register;