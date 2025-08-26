import "./style.css";
import { HomeFourData } from "../../../Data";
import { HomeFourQuestion } from "../../../Data";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
// import FAQItem from "../../../Test";
import Question from "../Question";

const HomeFour = () => {
  const [arrow, setArrow] = useState(null);
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  const navigate = useNavigate();

  //   useEffect(() => {
  //   if (isOpen && contentRef.current) {
  //     setHeight(`${contentRef.current.scrollHeight}px`);
  //   } else {
  //     setHeight("0px");
  //   }
  // }, [isOpen]);

  const OnNav = (path) => {
    navigate(path);
  };

  return (
    <div className="home-4">
      <div className="home-4-1">
        <h1>HouseBoat Categories</h1>
        <p>
          Embark on an unforgettable journey through the serene backwaters of
          Alleppey aboard a traditional Kerala houseboat. Immerse yourself in
          the tranquil beauty of these waterways while indulging in the luxury
          and comfort of our meticulously crafted vessels
        </p>
      </div>
      <div className="home-4-2">
        {HomeFourData.map((i, index) => {
          return (
            <div
              onClick={() => navigate(`/houseboat/${i.path}`)}
              key={index}
              className="home-4-3"
            >
              <div className="home-4-3-img">
                <img src={i.image} alt="" />
              </div>
              <div className="home-4-3-text">
                <h3>{i.title}</h3>
                <p>Read More</p>
                <span></span>
              </div>
            </div>
          );
        })}
      </div>
      {/* <div className="home-4-4"> */}
      <h1>General Questions</h1>
      <div className="home-4-4-3">
        <div className="home-4-4-2">
          {HomeFourQuestion.slice(0, 5).map((i, index) => (
            <Question key={index} i={i} index={index} />
          ))}
        </div>
        <div className="home-4-4-2">
          {HomeFourQuestion.slice(5, 10).map((i, index) => (
            <Question key={index} i={i} index={index} />
          ))}
        </div>
      </div>
      {/* </div> */}
    </div>
  );
};

export default HomeFour;
