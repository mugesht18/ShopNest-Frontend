import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/register.css";

function Register() {

const navigate = useNavigate();

const [formData, setFormData] = useState({
name: "",
username: "",
password: ""
});

const handleChange = (e) => {


setFormData({
  ...formData,
  [e.target.name]: e.target.value
});


};

const handleSubmit = async (e) => {


e.preventDefault();

try {

  await registerUser(formData);

  alert("Registration Successful");

  navigate("/login");

} catch (error) {

  console.log(error);

  alert("Registration Failed");
}


};

return (
<> <Navbar />


  <div className="register-container">

    <div className="register-card">

      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register
        </button>

      </form>

      <p className="login-link">
        Already have an account?
        <Link to="/login"> Login</Link>
      </p>

    </div>

  </div>

  <Footer />
</>


);
}

export default Register;
