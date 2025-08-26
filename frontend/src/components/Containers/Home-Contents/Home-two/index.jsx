import "./style.css";
import { HomeTwoData } from "../../../Data";
import Button from "../../../Elements/Button";
import { useNavigate } from "react-router-dom";

const HomeTwo = () => {
  const navigate = useNavigate();

  const OnNav = (path) => {
    navigate(path);
  };

  return (
    <div className="home-2-1">
      <div className="home-2-shade"></div>
      <h1>Our Services</h1>
      <p className="home-2-1-p">
        We offer a range of personalized experiences, from luxurious houseboat
        stays to scenic cruises, ensuring every moment spent on Tolake is
        unforgettable.
      </p>

      <div className="home-2-2">
        {HomeTwoData.map((i, index) => {
          return (
            <div
              onClick={() => navigate(i.path)}
              key={index}
              className="home-2-2-1"
            >
              <div className="home-2-2-1-img">
                <img src={i.image} alt="" />
                {/* <h2>House Boat For Honey</h2> */}
              </div>
              <span>
                <h2>{i.title}</h2>
                <p>{i.description}</p>
              </span>
            </div>
          );
        })}
      </div>
      <h1>Complementary Services</h1>
      <p className="home-2-1-p">
        We offer a range of personalized experiences, from luxurious houseboat
        stays to scenic cruises, ensuring every moment spent on Tolake is
        unforgettable.
      </p>
      <div className="home-2-2">
        <h3>
          <i class="fa-solid fa-utensils"></i> All Meals Included
        </h3>
        <h3>
          <i class="fa-solid fa-car"></i> Pick up and Drop
        </h3>
        <h3>
          <i class="fa-solid fa-person-walking"></i> Village Walk
        </h3>
        <h3>
          <i class="fa-solid fa-baseball"></i> Badminton(Evening Time)
        </h3>
        <h3>
          <i class="fa-solid fa-bowl-food"></i> Local Food
        </h3>
        {/* <h3>
          <i class="fa-solid fa-landmark"></i> Preparation Time
        </h3> */}
      </div>
    </div>
  );
};

export default HomeTwo;
