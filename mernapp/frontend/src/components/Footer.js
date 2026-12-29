import React from "react";
import { Link } from "react-router-dom";
import { ClocheIcon } from "./Icons";
function Footer() {
  return (
    <footer className="gf-footer">
      <div className="container gf-footer-inner">
        <div className="gf-footer-brand">
          <ClocheIcon size={22} />
          <span>GoFood</span>
        </div>
        <p className="gf-footer-tagline">
          Order delicious food at your doorstep
        </p>
        <ul className="gf-footer-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/createuser">Sign Up</Link>
          </li>
        </ul>
        <span className="gf-footer-copy">
          © 2026 GoFood, Inc. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
