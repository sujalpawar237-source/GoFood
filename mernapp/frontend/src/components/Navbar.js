import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Modal from "../Modal";
import Cart from "../screens/Cart";
import { useCart } from "./ContextReducer";

const ClocheIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 17h20" />
    <path d="M4 17a8 8 0 0 1 16 0" />
    <path d="M12 9V5" />
    <circle cx="12" cy="4" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="17" cy="20" r="1.5" />
    <path d="M3 4h2l2.6 12.4a1 1 0 0 0 1 .6h8.9a1 1 0 0 0 1-.8L20 8H6" />
  </svg>
);

export default function Navbar() {
  const [cartView, setCartView] = React.useState(false);
  let data = useCart();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("authToken");

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark gf-navbar sticky-top">
        <div className="container-fluid px-3 px-lg-4">
          <Link className="navbar-brand gf-brand" to="/">
            <ClocheIcon />
            GoFood
          </Link>
          <button
            className="navbar-toggler gf-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link gf-nav-link${isActive ? " active" : ""}`
                  }
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              {isLoggedIn ? (
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      `nav-link gf-nav-link${isActive ? " active" : ""}`
                    }
                    to="/myOrder"
                  >
                    My Orders
                  </NavLink>
                </li>
              ) : null}
            </ul>
            <div className="d-flex align-items-center gap-2 ms-auto">
              {!isLoggedIn ? (
                <>
                  <Link className="gf-btn-ghost" to="/login">
                    Login
                  </Link>
                  <Link className="gf-btn-primary" to="/createuser">
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="gf-btn-cart"
                    onClick={() => setCartView(true)}
                  >
                    <CartIcon />
                    My Cart
                    {data.length > 0 ? (
                      <Badge pill bg="danger" className="gf-cart-badge">
                        {data.length}
                      </Badge>
                    ) : null}
                  </button>
                  {cartView ? (
                    <Modal onClose={() => setCartView(false)}>
                      <Cart />
                    </Modal>
                  ) : null}
                  <button
                    type="button"
                    className="gf-btn-ghost"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
