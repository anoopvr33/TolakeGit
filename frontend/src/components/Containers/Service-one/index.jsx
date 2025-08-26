import "./style.css";
import { HomeFourData } from "../../Data";
import Button from "../../Elements/Button";
import Heading from "../../Elements/Heading";

const HotelServiceOne = () => {
  return (
    <div className="hotel-service-main">
      <Heading heading={"HouseBoat Cruise"}></Heading>
      <span>
        Luxury houseboats in Alleppey offer an opulent and immersive experience
        on the scenic backwaters
      </span>

      <div className="hotel-service-1">
        {HomeFourData.slice(0, 4).map((i, index) => {
          return (
            <div key={index} className="hotel-service-1-1">
              <div className="hotel-service-1-1-img">
                <img src={i.image} alt="" />
              </div>
              <span>
                <h2>{i.title}</h2>
                <p>6:00am - 7:00pm</p>
                <p>
                  Highlights: Misty backwater, birds chirping, fishermen at
                  work, calm waters
                </p>
                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Laudantium amet laborum corrupti temporibus nesciunt saepe
                  vero
                </p>
                {/* <p>{i.price}</p> */}
                <Button child={"Book Now"} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HotelServiceOne;
