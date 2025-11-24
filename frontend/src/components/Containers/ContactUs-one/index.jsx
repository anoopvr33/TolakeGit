import "./style.css";
import Heading from "../../Elements/Heading";

const ContactOne = () => {
  return (
    <div className="contact-1">
      <Heading
        heading={
          <>
            Get Support{" "}
            <i style={{ color: "white" }} class="fa-solid fa-handshake"></i>
          </>
        }
      ></Heading>
      <div className="contact-1-2">
        <span>
          <i className="fa-solid fa-envelope"></i>
          <nav>
            <h2>Send Email</h2>
            <a href="mailto:mail@tolake.in">mail@tolake.in</a>
          </nav>
        </span>
        <span>
          <i className="fa-brands fa-whatsapp"></i>
          <nav>
            <h2>WhatsApp Chat</h2>
            <a
              href="https://wa.me/919895833141"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat Now
            </a>
          </nav>
        </span>

        <span>
          <i className="fa-solid fa-phone"></i>
          <nav>
            <h2>Call Us</h2>
            <a href="tel:+919895833141">+91 9895833141</a>
          </nav>
        </span>
      </div>
      <div className="contact-1-3">
        <p>
          <i class="fa-solid fa-map-location-dot"></i> Google Map
        </p>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d375.66139162311686!2d76.35201048068826!3d9.501651128578091!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08850047c9a5e1%3A0xb8841eff6e0d07de!2sFinishing%20Point%20(Houseboat%20boading%20point)!5e0!3m2!1sen!2sin!4v1755161849121!5m2!1sen!2sin"
          width="90%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactOne;
