import "./style.css";
import { HomeFourData } from "../../Data";
import { useNavigate } from "react-router-dom";
import Heading from "../../Elements/Heading";

const HouseBoatOne = () => {
  const navigate = useNavigate();

  const OnNav = (path) => {
    navigate(path);
  };

  return (
    <div className="houseboat-1">
      <Heading heading={"Explore Our HouseBoats"} />
      <p className="hb-1-p">
        "Make your Wandering Life More Adventure and Joyfull With ToLake"
      </p>
      <div className="houseboat-1-2">
        {HomeFourData.map((i, index) => {
          return (
            <div
              onClick={() => {
                OnNav(`/houseboat/${i.path}`);
              }}
              key={index}
              className="houseboat-1-2-1"
            >
              <div className="houseboat-1-2-1-img">
                <img src={i.image} alt="" />
                <img src={i.image2} alt="" />
                <img src={i.image} alt="" />
                <img src={i.image2} alt="" />
              </div>
              <div className="hsb-1-2-1-img">
                <img src={i.image} alt="" />
                <img src={i.image2} alt="" />
              </div>
              <div className="houseboat-1-2-1-text">
                <h3>{i.title}</h3>
                <p>Read More</p>
                <span className="hb-span"></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HouseBoatOne;
