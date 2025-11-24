import { useState } from "react";
import HamburgerMenu from "../../Elements/Hamburger";
import "./style.css";
import { useNavigate } from "react-router-dom";

const Navbar = ({ bgcolor, head }) => {
  const [isOpen, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div>
      <nav
        style={{
          backgroundImage: bgcolor,
        }}
        className="navbar-1"
      >
        <img src="/tolake333.png" alt="" />

        <p>
          <a onClick={() => navigate("/")}>
            Home <span className="nav-span"></span>
          </a>
          {/* <a href="/about-us">
            About Us <span className="nav-span"></span>
          </a> */}
          <a onClick={() => navigate("/house-boat")}>
            Houseboat <span className="nav-span"></span>
          </a>
          <a onClick={() => navigate("/contact-us")}>
            Contact Us <span className="nav-span"></span>
          </a>
          <a
            onClick={() =>
              (window.location.href = "https://be.aiosell.com/book/885198c71e")
            }
          >
            BookNow <span className="nav-span"></span>
          </a>
        </p>
        <HamburgerMenu isOpen={isOpen} onClick={() => setOpen(!isOpen)} />
      </nav>
      {isOpen && (
        <nav className="navbar-2">
          <div className="navbar-2-1">
            <a href="/">Home</a>
            {/* <a href="/about-us">About Us</a> */}
            <a onClick={() => navigate("/house-boat")}>Houseboat</a>
            <a onClick={() => navigate("/contact-us")}>Contact Us</a>
            <a
              onClick={() =>
                (window.location.href =
                  "https://be.aiosell.com/book/885198c71e")
              }
            >
              Book Now
            </a>
          </div>
        </nav>
      )}
    </div>
  );
};

export default Navbar;
