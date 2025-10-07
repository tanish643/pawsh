import React from "react";
import developerPng from "./images/developer-png.png";

const Contact = () => {
  return (
    <div className="contactUs-main-container">
      <div className="contactUs-left-para">
        <h3>Let's get in touch</h3>
        <i class="fa fa-envelope"></i>
        <a class="mail-links" href="mailto:Pawsh.get@gmail.com">
          Pawsh.get@gmail.com
        </a>


        <i class="fa fa-instagram"></i>
        <a class="mail-links" href="https://www.instagram.com/pawshteam?igsh=ZDJ6OWZoaG03c2R3">
          @pawshteam
        </a>

        <i class="fa fa-phone"></i>
        <a class="mail-links" href="tel:+9962950262">
          <a class="mail-links" href="tel:+9342865005">
            <a class="mail-links" href="tel:+8088552442">
              <a class="mail-links" href="tel:+7204507571"></a>
            </a>
          </a>
         <p>+9962950262</p>

         <p>+9342865005</p>

          <p>+8088552442</p>

          <p>+7204507571</p>
          
        </a>
      </div>
      <div className="contactUs-pic">
        <img src={developerPng} alt="Profile"/>
      </div>
    </div>
  );
};

export default Contact;
