export default function Testimonial() {
  return (
    <>

      <div className="testimonials page_section" id="testimonials">
        <div className="testimonials_background_container prlx_parent">
          <div
            className="testimonials_background prlx"
            style={{ backgroundImage: "url(images/testimonials_background.jpg)" }}
          ></div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>What Our Students Say</h1>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="testimonials_slider_container">
                <div className="owl-carousel owl-theme testimonials_slider">

                  <div className="owl-item">
                    <div className="testimonials_item text-center">
                      <div className="quote">“</div>
                      <p className="testimonials_text">IBTECH is the home of ICT. It is the first place I learned web design. I enjoyed my learning journey at the centre because the instructors are kind and humble, and they are always ready to put you through.</p>
                      <div className="testimonial_user">
                        <div className="testimonial_name">Muhammad Muhammad</div>
                        <div className="testimonial_title">IBTECH Student</div>
                      </div>
                    </div>
                  </div>

                  <div className="owl-item">
                    <div className="testimonials_item text-center">
                      <div className="quote">“</div>
                      <p className="testimonials_text">IBTECH has been a great help, giving me more than I asked for. Good equipment and materials, 100% reliable. In fact, thumbs up. Keep up the good work.</p>
                      <div className="testimonial_user">
                        <div className="testimonial_name">Faeeza Mustapha</div>
                        <div className="testimonial_title">IBTECH Student</div>
                      </div>
                    </div>
                  </div>

                  <div className="owl-item">
                    <div className="testimonials_item text-center">
                      <div className="quote">“</div>
                      <p className="testimonials_text">IBTECH isn't just a computer training centre but more of a family. I am glad I had my training here. It gives the best relationship with students. I had the best training of my life and got to meet great intellects. IBTECH is just the best.</p>
                      <div className="testimonial_user">
                        <div className="testimonial_name">Agba Chubiyo Donatus</div>
                        <div className="testimonial_title">IBTECH Student</div>
                      </div>
                    </div>
                  </div>

                  <div className="owl-item">
                    <div className="testimonials_item text-center">
                      <div className="quote">“</div>
                      <p className="testimonials_text">IBTECH is not just a place to learn computers but a place to plan your future by applying computer skills. It is a place you will never regret coming to. After learning from IBTECH, you will surely know that computers are simple. Come and witness it yourself.</p>
                      <div className="testimonial_user">
                        <div className="testimonial_name">Abdu Umar Likoro</div>
                        <div className="testimonial_title">IBTECH Student</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}