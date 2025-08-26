import { useEffect, useRef, useState } from "react";
import "./style.css";

const HomeThree = () => {
  const [num, setNum] = useState(539);
  const [num2, setNum2] = useState(39);
  const [num3, setNum3] = useState(189);
  const [num4, setNum4] = useState(950);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const interval = setInterval(() => {
          setNum((prev) => {
            if (prev >= 589) {
              clearInterval(interval);
              return prev;
            }
            return prev + 1;
          });
          setNum2((prev) => {
            if (prev >= 89) {
              clearInterval(interval);
              return prev;
            }
            return prev + 1;
          });
          setNum3((prev) => {
            if (prev >= 239) {
              clearInterval(interval);
              return prev;
            }
            return prev + 1;
          });
          setNum4((prev) => {
            if (prev >= 1000) {
              clearInterval(interval);
              return prev;
            }
            return prev + 1;
          });
        }, 20);

        observer.disconnect(); // stop observing after start
      }
    });

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-3">
      <div className="home-3-1"></div>
      <div className="home-3-2">
        <h2 ref={ref}>
          {num} <span>Rooms</span>
        </h2>
        <h2 ref={ref}>
          {num2} <span>HouseBoats</span>
        </h2>
        <h2 ref={ref}>
          {num3} <span>Staff</span>
        </h2>
        <h2 ref={ref}>
          {num4}+ <span>Bookings</span>
        </h2>
        {/* <h2>
          589 <span>Rooms</span>
        </h2> */}
      </div>
      <div className="home-3-3">
        <h1>
          Glide Through <span>Kerala's</span> Back Water Where Peace Meets
          Beauty
        </h1>
      </div>
    </div>
  );
};
// import React, { useEffect, useState } from 'react';
// import './AnimatedStats.css';

// const Stat = ({ label, target }) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const increment = 50;
//     const interval = setInterval(() => {
//       setCount((prev) => {
//         const next = prev + increment;
//         if (next >= target) {
//           clearInterval(interval);
//           return target;
//         }
//         return next;
//       });
//     }, 50); // Adjust speed here (ms)

//     return () => clearInterval(interval);
//   }, [target]);

//   return (
//     <h2>
//       {count}{target >= 1000 ? '+' : ''} <span>{label}</span>
//     </h2>
//   );
// };

// const AnimatedStats = () => {
//   return (
//     <div className="home-3-2">
//       <Stat label="Rooms" target={589} />
//       <Stat label="HouseBoats" target={89} />
//       <Stat label="Staff Members" target={239} />
//       <Stat label="Bookings" target={1000} />
//     </div>
//   );
// };

// export default AnimatedStats;

export default HomeThree;
