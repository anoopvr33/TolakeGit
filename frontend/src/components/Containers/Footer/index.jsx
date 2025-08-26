import { useNavigate } from "react-router-dom";
import "./style.css";

const Footer = () => {
  const navigate = useNavigate();

  const OnNav = (path) => {
    navigate(path);
  };

  return (
    <div className="footer-1">
      <img src="/tolake333.png" alt="" />
      <div className="footer-1-1">
        <h2>Quick Links</h2>
        <p onClick={() => OnNav("/")}>Home</p>
        <p onClick={() => OnNav("/house-boat")}>HouseBoats</p>
        <p onClick={() => OnNav("/about-us")}>About Us</p>
        <p onClick={() => OnNav("/contact-us")}>Contact Us</p>
      </div>
      <div className="footer-1-1">
        <h2>Houseboats</h2>
        <p onClick={() => OnNav("/house-boat")}>HouseBoat Cruise</p>
        <p onClick={() => OnNav("/shikkara")}>Shikkara Cruise </p>
        <p onClick={() => OnNav("/kayaking")}>Kayaking</p>
        <p onClick={() => OnNav("/canoeing")}>canoeing</p>
      </div>
      <div className="footer-1-1">
        <h2>Contact Info</h2>
        <p>
          <i class="fa fa-phone" aria-hidden="true"></i> +91 9895833141
        </p>
        <p>
          <i className="fa fa-envelope" aria-hidden="true"></i>mail@tolake.in
        </p>

        <p>
          <i className="fa fa-map-marker" aria-hidden="true"></i>
          Punnamada, Finishing Point Alappuzha, <br /> Kerala 688013
        </p>
      </div>
    </div>
  );
};

export default Footer;
