// ////////////////////////---------------------------- float of content of auto height when click arrow

// import { useEffect, useRef, useState } from "react";

// const FAQItem = ({ i, index }) => {
//   const contentRef = useRef(null);
//   const [height, setHeight] = useState("0px");
//   const [arrow, setArrow] = useState(null);
//   const isOpen = arrow === index;

//   useEffect(() => {
//     if (isOpen && contentRef.current) {
//       setHeight(`${contentRef.current.scrollHeight}px`);
//     } else {
//       setHeight("0px");
//     }
//   }, [isOpen]);

//   return (
//     <div className="home-10">
//       <h3>
//         {i.question}
//         {isOpen ? (
//           <i
//             onClick={() => setArrow(null)}
//             className="fa-solid fa-angle-up"
//           ></i>
//         ) : (
//           <i
//             onClick={() => setArrow(index)}
//             className="fa-solid fa-angle-down"
//           ></i>
//         )}
//       </h3>

//       <p
//         ref={contentRef}
//         className="home-4-10"
//         style={{
//           height: height,
//           overflow: "hidden",
//           transition: "height 0.4s ease",
//         }}
//       >
//         {i.answer}
//       </p>
//     </div>
//   );
// };

// export default FAQItem;

// ///////////////////----------- close button animation when click on bars turn to close

// // HamburgerMenu.jsx
// import React, { useState } from 'react';
// import './HamburgerMenu.css';

// const HamburgerMenu = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div
//       className={`hamburger ${isOpen ? 'open' : ''}`}
//       onClick={() => setIsOpen(!isOpen)}
//     >
//       <span></span>
//       <span></span>
//       <span></span>
//     </div>
//   );
// };

// export default HamburgerMenu;

// .hamburger {
//   width: 30px;
//   height: 22px;
//   display: flex;
//   flex-direction: column;
//   justify-content: space-between;
//   cursor: pointer;
// }

// .hamburger span {
//   display: block;
//   height: 4px;
//   background: #333;
//   border-radius: 2px;
//   transition: 0.3s ease-in-out;
// }

// .hamburger.open span:nth-child(1) {
//   transform: translateY(9px) rotate(45deg);
// }

// .hamburger.open span:nth-child(2) {
//   opacity: 0;
// }

// .hamburger.open span:nth-child(3) {
//   transform: translateY(-9px) rotate(-45deg);
// }

// import React, { useState } from "react";
// import "./style.css";

// const Test = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div
//       className={`hamburger ${isOpen ? "open" : ""}`}
//       onClick={() => setIsOpen(!isOpen)}
//     >
//       <span></span>
//       <span></span>
//       <span></span>
//     </div>
//   );
// };

// export default Test;

// --------------------------------//////////skeleton loading

// import React from "react";
// import "./style.css";

// const Test = () => {
//   return (
//     <div>
//       {/* <h1>Halo</h1> */}
//       <div class="skeleton-container">
//         <div className="haai">
//           <div class="skeleton skeleton-avatar"></div>
//         </div>

//         <div class="skeleton skeleton-text short"></div>
//         <div class="skeleton skeleton-text"></div>
//         <div class="skeleton skeleton-text"></div>
//       </div>
//     </div>
//   );
// };

// export default Test;

// import React from "react";
// // import { render } from 'react-dom';
// import WaterWave from "react-water-wave";
// // import image from './path-to/demo.jpg';

// const Test = () => {
//   return (
//     <WaterWave
//       style={{
//         width: "100%",
//         height: "100vh",
//       }}
//       imageUrl={"/public/1225008.jpg"}
//     >
//       {(methods) => (
//         /* children components */
//         <h2 className="halo-12">Halo</h2>
//       )}
//     </WaterWave>
//   );
// };

// export default Test;
// render(<App />, document.querySelector('#root'));

//halo for test
