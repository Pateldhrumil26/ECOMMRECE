import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../css/login.css";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/user/login', {
        email,
        password,
      });

      // ✅ Login success
      const { token, role } = response.data;

      localStorage.setItem('token', token); // Save token
      localStorage.setItem("role", role);
    


      setMessage('Login successful!');

      
      // 🔁 Redirect based on role
      if (role) {
        navigate('/admin');
      } else {
        navigate('/home');
      }

    } catch (error) {
      // ❌ Handle errors
      if (error.response && error.response.data) {
        setMessage(error.response.data.message);
      } else {
        setMessage('Something went wrong');
      }
    }
  };


  return (
    <div className="form-container">
      <form onSubmit={handleLogin} className="form-box">
        <h2>Login</h2>
        {message && <p className="message">{message}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        <p className="form-footer">
          Don't have an account? <span onClick={() => navigate('/register')}>Register</span>
        </p>
      </form>
    </div>
  );
};

export default Login;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import "../css/login.css";

// import Navbar from '../components/Navbar';
// import Footer from '../components/Footer';

// const Login = () => {

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       setMessage('Please fill in all fields');
//       return;
//     }

//     try {

//       const response = await axios.post(
//         'http://localhost:5000/api/user/login',
//         {
//           email,
//           password,
//         }
//       );

//       const { token, role } = response.data;

//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);

//       setMessage('Login successful!');

//       // Redirect based on role
//       if (role === "admin") {
//         navigate('/admin');
//       } else {
//         navigate('/home');
//       }

//     } catch (error) {

//       if (error.response && error.response.data) {
//         setMessage(error.response.data.message);
//       } else {
//         setMessage('Something went wrong');
//       }

//     }
//   };

//   return (
//     <>

//       {/* Navbar */}
//       <Navbar />

//       {/* Login Form */}
//       <div className="form-container">

//         <form onSubmit={handleLogin} className="form-box">

//           <h2>Login</h2>

//           {message && (
//             <p className="message">{message}</p>
//           )}

//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit">
//             Login
//           </button>

//           <p className="form-footer">
//             Don't have an account?
//             <span onClick={() => navigate('/register')}>
//               Register
//             </span>
//           </p>

//         </form>

//       </div>

//       {/* Footer */}
//       <Footer />

//     </>
//   );
// };

// export default Login;