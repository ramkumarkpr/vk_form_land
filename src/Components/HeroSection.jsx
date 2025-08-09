import React from "react";
import "../App.css";

import VKFORMLOGO from "../images/vk_form_logo.png";
import UTUBELOGO from "../images/utube.png";

const HeroSection = () => {
  return (
    <>
      <section>
        <article className="hero-section-1">
          <div className="flex justify-center">
            <img width={100} src={VKFORMLOGO} alt="" />
          </div>
          <div className="hero-tag">
            <h1>Inspired By Excellence &amp; Innovation</h1>
            <p>
              We offer a wide range of high quality, high Yeilding,disease
              resistant products
            </p>
          </div>
          <div className="flex justify-center line-horizontal ">
            <hr className="w-56 h-0.5 bg-green-700 mx-auto my-4 rounded" />
          </div>
        </article>

        <article className="hero-section-2 grid grid-cols-2">
          <div>
            <div>
              <h1>WHY CHOOSE PPR PRODUCTS ?</h1>
              <p className="para-for-reason">
                we believe that quality seeds are the foundation of a successful
                harvest. Here’s why farmers across the region trust us for their
                agricultural needs
              </p>
            </div>

            <div>
              <ul className="list-of-reasons">
                <li>1. High Germination Rate</li>
                <p>
                  Our seeds are rigorously tested to ensure exceptional
                  germination rates, leading to{" "}
                  <span className="font-bold">
                    faster, healthier plant growth
                  </span>{" "}
                  .
                </p>

                <li>2. Scientifically Developed & Tested</li>
                <p>
                  Every seed we offer is{" "}
                  <span className="font-bold">
                    carefully bred and scientifically validated
                  </span>{" "}
                  to perform under varying soil and climate conditions, ensuring
                  consistency and reliability. .
                </p>

                <li>3. Wide Variety of Crops</li>
                <p>
                  From vegetables and pulses to grains and oilseeds, we provide
                  a{" "}
                  <span className="font-bold">
                    diverse range of high-performance seeds
                  </span>{" "}
                  to meet your specific farming needs.
                </p>

                <li>4. Pest & Disease Resistance</li>
                <p>
                  Our seeds are selected for{" "}
                  <span className="font-bold">natural resistance </span> to
                  common pests and diseases, helping reduce chemical usage and
                  safeguarding your soil health.
                </p>

                <li>5. Farmer-Centric Support</li>
                <p>
                  At PPR, we don’t just sell seeds — we build partnerships. Our
                  team provides{" "}
                  <span className="font-bold">
                    guidance, seasonal tips, and on-ground support
                  </span>{" "}
                  to help you get the best out of every planting cycle. and
                  improved crop yields.
                </p>

                <li>6. Affordable, Without Compromising Quality</li>
                <p>
                  We believe every farmer deserves access to premium-quality
                  seeds. That’s why our products are
                  <span className="font-bold"> competitively priced,</span>{" "}
                  offering {""}
                  <span className="font-bold">high returns on investment</span>
                </p>

                <li> 7. Trusted by Thousands of Farmers</li>
                <p>
                  Join a growing community of satisfied farmers who have seen
                  real results using PPR seeds
                  <span className="font-bold">
                    — higher productivity, better resilience, and peace of mind.
                  </span>{" "}
                </p>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img src={UTUBELOGO} alt="" />
            Demo Video to Play
          </div>
        </article>
      </section>
      <br />
      <br />
    </>
  );
};

export default HeroSection;
