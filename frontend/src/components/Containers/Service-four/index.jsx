// import "./style.css";
import { HomeFourData } from "../../Data";
import Button from "../../Elements/Button";
import Heading from "../../Elements/Heading";
import { ServiceFour } from "../../Data";

const HotelServiceFour = () => {
  return (
    <div className="hotel-service-main">
      <Heading heading={"Kayaking"}></Heading>
      <span>
        <strong>Kayaking</strong> is a water sport where you paddle a small,
        narrow boat called a kayak using a double-bladed paddle. Unlike a canoe,
        in a kayak, you sit with your legs extended in front of you, often with
        your body enclosed inside the cockpit. Kayaking is faster and more agile
        than canoeing and is ideal for exploring tight canals, open lakes, and
        rivers.
      </span>
      <span>
        <strong>Kayaking in Alleppey (Alappuzha), Kerala</strong> <br />
        Alleppey is one of the
        <strong> best backwater destinations in India</strong> for kayaking,
        with its unique network of narrow canals, rivers, paddy fields, and
        lakes that offer a thrilling and immersive experience. <br /> Here are
        the most popular kayaking options in Alleppey :
      </span>

      <div className="hotel-service-1">
        {ServiceFour.map((i, index) => {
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
                {i.route && (
                  <p>
                    <strong>Route : </strong>
                    {i.route}
                  </p>
                )}

                <p>
                  <strong>Highlights :</strong> {i.highlight}
                </p>
                <p>
                  <strong>Best For :</strong> {i.best}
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
          <strong>Safety and Essentials</strong>
        </h3>
        <ol>
          <li>Life jackets are mandatory and provided.</li>
          <li>Basic training offered for beginners.</li>
          <li>Waterproof bags for valuables often provided.</li>
          <li>Wear light clothing; carry sunscreen and water.</li>
        </ol>
      </span>
      <span>
        <h3>
          <strong>Why Choose Kayaking in Alleppey?</strong>
        </h3>
        <ol>
          <li>
            Reach remote backwater canals not accessible by houseboats or
            motorboats.
          </li>
          <li>Best way to experience eco-tourism and local life up close.</li>
          <li>Active yet peaceful – paddle at your own pace.</li>
          <li>
            Amazing for <strong>birdwatching, photography,</strong> and
            adventure.
          </li>
        </ol>
      </span>
    </div>
  );
};

export default HotelServiceFour;
