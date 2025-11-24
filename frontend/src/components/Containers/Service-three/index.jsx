// import "./style.css";
// import { HomeFourData } from "../../Data";
import { ServiceThree } from "../../Data";
import Button from "../../Elements/Button";
import Heading from "../../Elements/Heading";

const HotelServiceThree = () => {
  return (
    <div className="hotel-service-main">
      <Heading heading={"Canoeing"}></Heading>
      <span>
        <strong>Canoeing</strong> is a water-based activity that involves
        paddling a narrow, lightweight boat called a 'canoe' using a
        single-bladed paddle. In canoeing, you typically sit or kneel inside the
        canoe and navigate through calm or slow-moving waters like lakes,
        rivers, or backwaters. It's a peaceful and eco-friendly way to explore
        nature, enjoy scenic beauty, and observe wildlife, especially in serene
        areas like Kerala's backwaters.
      </span>

      <div className="hotel-service-1">
        {ServiceThree.map((i, index) => {
          return (
            <div key={index} className="hotel-service-1-1">
              <div className="hotel-service-1-1-img">
                <img src={i.image} alt="" />
              </div>
              <span>
                <h2>{i.title}</h2>
                <p>
                  <strong>Time :</strong> {i.time}
                </p>

                {i.option && (
                  <p>
                    <strong>Option : </strong>
                    {i.option}
                  </p>
                )}

                <p>
                  <strong>Highlight : </strong>
                  {i.highlight}
                </p>
                <p>
                  <strong>Best For : </strong>
                  {i.best}
                </p>
                {/* <p>{i.price}</p> */}
                <Button
                  onClick={() => {
                    window.location.href =
                      "https://be.aiosell.com/book/885198c71e";
                  }}
                  child={"Book Now"}
                />
              </span>
            </div>
          );
        })}
      </div>
      <span>
        <h3>
          <strong>Why Choose Canoeing in Alleppey?</strong>
        </h3>
        <ol>
          <li>
            Access to narrow canals where motorboats and houseboats can’t go.
          </li>
          <li> Eco-friendly, zero pollution and noise.</li>
          <li>
            Intimate views of *village life, birds, paddy fields, temples, and
            fishermen.
          </li>
          <li>
            Often includes local guides* who explain the culture and ecology
          </li>
        </ol>
      </span>
    </div>
  );
};

export default HotelServiceThree;
