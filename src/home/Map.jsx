
export default function Map() {
  return (
    <>
      {/* Google Map */}
      <div className="col-lg-4 contact-map">
        <iframe
          title="IBTECH Computer Training Location"
          src="https://www.google.com/maps?q=No+4A+Skoto+Road+MTD+Junction+Sabon+Gari+Zaria+Kaduna+Nigeria&output=embed"
          width="100%"
          height="100%"
          style={{ border: "0", minHeight: "350px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        >
        </iframe>
      </div>

      {/* Contact Form */}
      <div className="col-lg-4 contact-form">
        <div className="contact-form-content">

          <h2>Send Us a Message</h2>

          <p>Have a question? Send us a message and we will be glad to hear from you.</p>

          <form action="#" method="POST">

            <div className="form-group">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Your Email"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                className="form-control"
                placeholder="Subject"
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                className="form-control"
                rows="5"
                placeholder="Your Message"
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message
            </button>

          </form>

        </div>
      </div>
    </>
  );
}