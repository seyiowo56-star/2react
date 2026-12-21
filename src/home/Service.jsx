export default function Service() {
  return (
    <>

      <section className="services_section page_section" id="services">
        <div className="container">

          <div className="section_title text-center">
            <h1>Our Services</h1>
          </div>

          <div className="row">

            {/* ICT Consultancy */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-laptop"></i>
                </div>
                <div className="service_content">
                  <h4>ICT Consultancy</h4>
                  <p>ICT consultancy services to support technology needs.</p>
                </div>
              </div>
            </div>

            {/* Web Design and Development */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-code"></i>
                </div>
                <div className="service_content">
                  <h4>Web Design and Development</h4>
                  <p>Website design and development services for different needs.</p>
                </div>
              </div>
            </div>

            {/* ICT Infrastructure */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-server"></i>
                </div>
                <div className="service_content">
                  <h4>Supply of ICT Infrastructure</h4>
                  <p>Supply of ICT infrastructure, installation and maintenance.</p>
                </div>
              </div>
            </div>

            {/* Inventory Management */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-database"></i>
                </div>
                <div className="service_content">
                  <h4>Inventory and Management System Solutions</h4>
                  <p>Inventory and management system solutions for organizational needs.</p>
                </div>
              </div>
            </div>

            {/* School Management */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-school"></i>
                </div>
                <div className="service_content">
                  <h4>School Management System Solutions</h4>
                  <p>Technology solutions to support school management.</p>
                </div>
              </div>
            </div>

            {/* E-commerce */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="service_item">
                <div className="service_icon">
                  <i className="fas fa-shopping-cart"></i>
                </div>
                <div className="service_content">
                  <h4>E-commerce Solutions</h4>
                  <br />
                  <p>Digital commerce solutions for business needs.</p>
                  <br />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Instructors */}
      <div className="popular page_section" id="instructors">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>Meet Our Instructors</h1>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <p>Our instructors support students through practical lessons, clear explanations and guidance as they build computer and information technology skills.</p>
              <p>At IBTECH, we encourage an interactive learning experience where students can ask questions, practise and develop confidence.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Training Gallery */}
      <div className="popular page_section" id="gallery">
        <div className="container">

          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>IBTECH Gallery</h1>
              </div>
            </div>
          </div>

          <div className="row">

            <div className="col-md-4 mb-4">
              <img src="img/1a01246bd66fb499cb8756fa215f1f730.png"
                alt="IBTECH computer training"
                className="gallery-img" />
            </div>

            <div className="col-md-4 mb-4">
              <img src="img/52a72752c674ed3b58152a4c96dfef250.jpg"
                alt="IBTECH technology learning"
                className="gallery-img" />
            </div>

            <div className="col-md-4 mb-4">
              <img src="img/b25efe29fc727a4beea2659cfe2581550.jpg"
                alt="IBTECH ICT services"
                className="gallery-img" />
            </div>

            <div className="col-md-4 mb-4">
              <img src="img/52a72752c674ed3b58152a4c96dfef250.jpg"
                alt="IBTECH ICT services"
                className="gallery-img" />
            </div>

            <div className="col-md-4 mb-4">
              <img src="img/images2.jpeg"
                alt="IBTECH computer training"
                className="gallery-img" />
            </div>

            <div className="col-md-4 mb-4">
              <img src="img/images4.jpeg"
                alt="IBTECH ICT services"
                className="gallery-img" />
            </div>

          </div>
        </div>
      </div>

      {/* LIGHTBOX */}
      <div id="lightbox">
        <span className="close-lightbox">&times;</span>
        <img id="lightbox-img" src="" alt="Enlarged gallery image" />
      </div>

      {/* IBTECH Location Map */}
      <div className="popular page_section" id="location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="section_title text-center">
                <h1>Find IBTECH</h1>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col text-center">
              <p>IBTECH Computer Training, Zaria, Kaduna State, Nigeria.</p>

              <div style={{ width: "100%" }}>
                <iframe
                  title="Map showing IBTECH Computer Training in Zaria"
                  src="https://www.google.com/maps?q=IBTECH%20Computer%20Training%2C%20Zaria%2C%20Kaduna%20State%2C%20Nigeria&output=embed"
                  width="100%"
                  height="400"
                  style={{ border: "0" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                >
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}