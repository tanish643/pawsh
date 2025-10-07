import React from "react";
import { Link } from "react-router-dom";
import logo from "./images/logo.png";

const Footer = (props) => {
  return (
    <footer className="footer">
      <div>
        <Link className="logo-container" to="/">
          <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
          <p>{props.title}</p>
        </Link>
      </div>
      <div className="below-footer">
        <p>
          You can reach me at{" "}
          <a className="mail-links" href="mailto:Pawsh.get@gmail.com">
            Pawsh.get@gmail.com
          </a>
        </p>
       
        <p>&copy; Pawsh</p>
      </div>
    </footer>
  );
};

export default Footer;
