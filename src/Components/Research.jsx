import React from "react";
import SEEDSIMG from "../images/seeds.png";
import NURSERYIMG from "../images/nursery.png";
import EXPORTIMG from "../images/export.png";

const Research = () => {
  return (
    <>
      <section className="research-section grid grid-cols-2 gap-7 bg-gray-100">
        <article>
          <div>
            <h4 className="uppercase font-bold text-2xl">
              World Class Research
            </h4>
            <p className="text-justify">
              PPR Farms and Seeds is committed to excellence in agricultural
              research, seed innovation, and{" "}
              <b>sustainable farming solutions</b>. Our goal is to empower
              farmers with advanced, reliable, and high-yielding seed varieties
              suited for diverse climates and soil conditions.
            </p>
          </div>

          <div className="research-lists">
            <ul className="flex flex-col gap-4 text-justify">
              <li>
                <span className="text-black font-bold ">
                  Innovative Seed Solutions
                </span>{" "}
                - We focus on delivering <b>high-yield, disease-resistant </b>
                and <b>climate-adaptive</b> seed varieties that help farmers
                boost productivity and profitability.
              </li>
              <li>
                <span className="text-black font-bold">
                  Farmer-Centric Approach
                </span>{" "}
                – At the core of everything we do is the
                <b> success and well-being of farmers</b>. We listen, adapt, and
                evolve to meet real-world challenges on the field.
              </li>
              <li>
                <span className="text-black font-bold">
                  Knowledge over Profits
                </span>{" "}
                – Our vision is to cultivate a{" "}
                <b>community of educated, empowered farmers </b> by prioritizing
                training, transparency, and trust over commercial gains.
              </li>
            </ul>
          </div>
        </article>

        <article>
          <div>
            <h4 className="uppercase font-bold text-2xl">Our Values</h4>
            <details open>
              <summary>OUR VISION</summary>
              <div className="text-justify">
                We envisage a knowledgeable and prosperous farming community
                where we can act as a major contributor by sharing the best in
                research technology and quality seeds that ensure optimal yield
                and also by sharing our own experience as fellow farmers.
              </div>
            </details>
            <details open>
              <summary>OUR MISSION</summary>
              <div className="text-justify">
                We envisage a knowledgeable and prosperous farming community
                where we can act as a major contributor by sharing the best in
                research technology and quality seeds that ensure optimal yield
                and also by sharing our own experience as fellow farmers.
              </div>
            </details>
            <details open>
              <summary>OUR PROMISE</summary>
              <div className="text-justify">
                We envisage a knowledgeable and prosperous farming community
                where we can act as a major contributor by sharing the best in
                research technology and quality seeds that ensure optimal yield
                and also by sharing our own experience as fellow farmers.
              </div>
            </details>
            <details open>
              <summary>OUR VALUE PROPOSITION</summary>
              <div className="text-justify">
                We envisage a knowledgeable and prosperous farming community
                where we can act as a major contributor by sharing the best in
                research technology and quality seeds that ensure optimal yield
                and also by sharing our own experience as fellow farmers.
              </div>
            </details>
            <details open>
              <summary>OUR WORK CULTURE</summary>
              <div className="text-justify">
                We envisage a knowledgeable and prosperous farming community
                where we can act as a major contributor by sharing the best in
                research technology and quality seeds that ensure optimal yield
                and also by sharing our own experience as fellow farmers.
              </div>
            </details>
          </div>
        </article>
      </section>

      <section className="research-images grid grid-cols-3 gap-4">
        <div className="h-full w-full">
          <img
            src={SEEDSIMG}
            alt="Seeds"
            className="h-full w-full object-cover rounded"
          />
        </div>
        <div className="h-full w-full">
          <img
            src={NURSERYIMG}
            alt="Nursery"
            className="h-full w-full object-cover rounded"
          />
        </div>
        <div className="h-full w-full bg-gray-100 rounded text-xl font-bold text-gray-700">
          <img
            src={EXPORTIMG}
            className="h-full w-full object-cover rounded"
            alt=""
          />
        </div>
      </section>

      <br />
      <br />
      <br />
    </>
  );
};

export default Research;
