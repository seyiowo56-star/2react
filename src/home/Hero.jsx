import { Navbar as BootstrapNavbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";


export default function Hero() {
  return (
    <>  

      <div className="hero_boxes">
        <div className="hero_boxes_inner">
          <div className="container">
            <div className="row">

              <div className="col-lg-4 hero_box_col">
                <div className="hero_box d-flex flex-row align-items-center justify-content-start">
                  <img src="images/earth-globe.svg" className="svg" alt="" />
                  <div className="hero_box_content">
                    <h2 className="hero_box_title">ICT Consultancy</h2>
                    <a href="#services" className="hero_box_link">view more</a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 hero_box_col">
                <div className="hero_box d-flex flex-row align-items-center justify-content-start">
                  <img src="images/books.svg" className="svg" alt="" />
                  <div className="hero_box_content">
                    <h2 className="hero_box_title">Computer Training</h2>
                    <a href="#courses" className="hero_box_link">view more</a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 hero_box_col">
                <div className="hero_box d-flex flex-row align-items-center justify-content-start">
                  <img src="images/professor.svg" className="svg" alt="" />
                  <div className="hero_box_content">
                    <h2 className="hero_box_title">Web Design & Development</h2>
                    <a href="#courses" className="hero_box_link">view more</a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* About IBTECH */}
      <div className="popular page_section" id="about">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>About IBTECH</h1>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <img src="img/testimonials_background.jpg" alt="About IBTECH Computer Training" style={{ width: "100%", height: "90%" }} />
            </div>
            <div className="col-lg-6">
              <h2>Welcome to IBTECH Computer Training</h2>
              <p>IBTECH COMPUTER TRAINING LTD was founded in 2021 by a group of enthusiastic, close-knit, young, ambitious and skilled professionals to provide an avenue for people interested in building a career in information technology using the latest technological developments and innovations.</p>
              <p>IBTECH Computer Training offers short, intensive and personalized courses that present new concepts and techniques through interactive classroom training, practical sessions and the application of theory. We prepare people to use technology to enhance their productivity in the workplace.</p>
              <a href="#">Read More</a>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose IBTECH */}
      <div className="popular page_section" id="features">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>Why Choose IBTECH</h1>
              </div>
            </div>
          </div>

          <div className="row services_row">
            <div className="col-lg-4 service_item">
              <h3>Practical Learning</h3>
              <p>Learn through hands-on classroom training, practical sessions and real-world application.</p>
            </div>

            <div className="col-lg-4 service_item">
              <h3>Personalized Training</h3>
              <p>Training is designed to introduce concepts and techniques in a supportive learning environment.</p>
            </div>

            <div className="col-lg-4 service_item">
              <h3>Career-Focused Skills</h3>
              <p>Build computer and information technology skills that can support your education and career goals.</p>
            </div>

            <div className="col-lg-4 service_item">
              <h3>Experienced Support</h3>
              <p>Get guidance from instructors and professionals as you develop your skills.</p>
            </div>

            <div className="col-lg-4 service_item">
              <h3>Affordable Learning</h3>
              <p>IBTECH is committed to providing outstanding and affordable training and services.</p>
            </div>

            <div className="col-lg-4 service_item">
              <h3>More Than Training</h3>
              <p>Explore training, ICT consultancy, web development and other technology solutions in one place.</p>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}