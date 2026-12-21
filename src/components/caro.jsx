import { Navbar as BootstrapNavbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";


export default function Caro() {
  return (
    <div className="home" id="home">
      <div className="hero_slider_container">
        <div className="hero_slider owl-carousel">

          <div className="hero_slide">
            <div className="hero_slide_background" style={{ backgroundImage: "url(../../img/img/1a01246bd66fb499cb8756fa215f1f730.png)" }}></div>
            <div className="hero_slide_container d-flex flex-column align-items-center justify-content-center">
              <div className="hero_slide_content text-center">
                <h1 data-animation-in="fadeInUp" data-animation-out="animate-out fadeOut">
                  Welcome to <span>IBTECH</span> Computer Training
                </h1>
              </div>
            </div>
          </div>

          <div className="hero_slide">
            <div className="hero_slide_background" style={{ backgroundImage: "url(../../img/img/pr.jpeg)" }}></div>
            <div className="hero_slide_container d-flex flex-column align-items-center justify-content-center">
              <div className="hero_slide_content text-center">
                <h1 data-animation-in="fadeInUp" data-animation-out="animate-out fadeOut">
                  Excellence, <span>Innovation</span> and Knowledge
                </h1>
              </div>
            </div>
          </div>

          <div className="hero_slide">
            <div className="hero_slide_background" style={{ backgroundImage: "url(../../img/img/rs-slider1-bg.jpg)" }}></div>
            <div className="hero_slide_container d-flex flex-column align-items-center justify-content-center">
              <div className="hero_slide_content text-center">
                <h1 data-animation-in="fadeInUp" data-animation-out="animate-out fadeOut">
                  Build Your Future with <span>Technology</span>
                </h1>
              </div>
            </div>
          </div>

        </div>

        <div className="hero_slider_left hero_slider_nav trans_200">
          <span className="trans_200">prev</span>
        </div>

        <div className="hero_slider_right hero_slider_nav trans_200">
          <span className="trans_200">next</span>
        </div>
      </div>
    </div>
  );
}