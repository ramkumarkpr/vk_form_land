import React from "react";
import VKFORMLOGO from "../images/vk_form_logo.png";
// import HEROIMG from "../images/hero-sec-image.png";
// import HEROIMG2 from "../images/hero-sec-img2.png";
// import HEROIMG3 from "../images/hero-sec-img3.png";
import HEROIMG4 from "../images/hero-sec-img4.png";
import "../App.css";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <section className="nav-section">
          {/* For logo */}

          <article className="logo-section">
            <div>
              <img src={VKFORMLOGO} width={100} alt="" />
            </div>

            <span className="logo-vertical"></span>

            <div className="vk-slogan">
              <h4>PPR SEEDS</h4>
              <p>From Our Soil to Your Soul</p>
            </div>
          </article>

          {/* Navlinks */}

          <article>
            <div>
              <ul className="nav-links">
                <li>Home</li>
                <li>About Us</li>
                <li>Research</li>
                <li>
                  Products <span className="rounded">New</span>
                </li>
                <li>News &amp; Events</li>
                <li>
                  Careers <span className="rounded">New</span>
                </li>
                <li>Contact us</li>
              </ul>
            </div>
          </article>
        </section>
      </nav>
      <section>
        {/* <img className="border min-w-full" src={HEROIMG} alt="" /> */}
        {/* <img className="border min-w-full" src={HEROIMG2} alt="" /> */}
        {/* <img className="border min-w-full" src={HEROIMG3} alt="" /> */}
        <img className="border min-w-full" src={HEROIMG4} alt="" />
      </section>
    </>
  );
};

export default Navbar;
