import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Modal from "../Modal";
import Cart from "../screens/Cart";
import { useCart } from "./ContextReducer";
import { ClocheIcon, CartIcon, LogoutIcon, UserIcon } from "./Icons";

export default function Navbar() {
  const [cartView, setCartView] = React.useState(false);
  let data = useCart();
  const navigate = useNavigate();
  const isLoggedIn = !!sessionStorage.getItem("authToken");
  const userName =
    sessionStorage.getItem("userName") ||
    (sessionStorage.getItem("userEmail") || "").split("@")[0];

  const handleLogout = () => {
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("userEmail");
    sessionStorage.removeItem("userName");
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
                  <span
                    className="gf-user-name d-none d-md-inline-flex"
                    title={userName}
                  >
                    <UserIcon />
                    <span className="gf-user-name-text">{userName}</span>
                  </span>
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
                    <LogoutIcon />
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
