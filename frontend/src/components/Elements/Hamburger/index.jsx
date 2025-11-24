// HamburgerMenu.jsx
import { useState } from "react";
import "./style.css";

const HamburgerMenu = ({ onClick, isOpen }) => {
  //   const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`hamburger-1 ${isOpen ? "open" : ""}`} onClick={onClick}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
};

export default HamburgerMenu;
