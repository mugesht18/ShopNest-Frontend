
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const role = localStorage.getItem("role");

  const logout = () => {

    localStorage.clear();

    window.location.href = "/";
  };

  return (
    <nav className="navbar">

      <h2 className="logo">ShopNest</h2>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div
        className={
          menuOpen
            ? "nav-links active"
            : "nav-links"
        }
      >

        <Link to="/">Home</Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/cart">
          Cart
        </Link>

        {!localStorage.getItem("token") && (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

        {role === "ADMIN" && (
          <Link to="/admin">
            Admin
          </Link>
        )}

        {localStorage.getItem("token") && (
          <button onClick={logout}>
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;

