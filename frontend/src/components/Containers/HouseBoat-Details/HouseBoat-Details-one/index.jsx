import "./style.css";
import Heading from "../../../Elements/Heading";
import HBDetailsTwo from "../House-Boat-Details-two";
import { useEffect, useState } from "react";
import Button from "../../../Elements/Button";
import {
  HBDeluxMain,
  HBLuxuryMain,
  HBPremiumMain,
  HBFamilyMain,
  HBSeminarMain,
  HBTogetherMain,
  HBFunctionsMain,
  HBHoneyMoonMain,
} from "../../../Data";
import { BsCurrencyRupee } from "react-icons/bs";
import { useParams } from "react-router-dom";

const HBDetailsOne = () => {
  const [dat, setData] = useState(0);

  const { data } = useParams();
  const [Details, setDetails] = useState({});

  useEffect(() => {
    if (data == "delux") {
      setDetails(HBDeluxMain);
    } else if (data == "premium") {
      setDetails(HBPremiumMain);
    } else if (data == "luxury") {
      setDetails(HBLuxuryMain);
    } else if (data == "functions") {
      setDetails(HBFunctionsMain);
    } else if (data == "family") {
      setDetails(HBFamilyMain);
    } else if (data == "seminars") {
      setDetails(HBSeminarMain);
    } else if (data == "honeymoon") {
      setDetails(HBHoneyMoonMain);
    } else if (data == "getogether") {
      setDetails(HBTogetherMain);
    }
    console.log("jhsdg", Details.images);
  }, [Details, data]);

  const Images = [
    "/boat11.jpeg",
    "/nature-sea-landscape-with-idyllic-view-water.jpg",
    "/pexels-raj-manohar-253004-29683812.jpg",
    "/view-boat-floating-water-with-nature-scenery.jpg",
  ];

  return (
    <div className="hbd-1">
      <Heading heading={Details.head}></Heading>
      <div className="hbd-1-1">
        <div className="hbd-1-3">
          <div className="hbd-1-1-img">
            <img src={Details.images && Details.images[dat]} alt="" />
          </div>
          <div className="hbd-1-1-imges">
            {Details.images &&
              Details.images.map((i, index) => {
                return (
                  <nav
                    style={{
                      border:
                        dat === index ? "2px solid rgb(198, 156, 109)" : "",
                    }}
                  >
                    <img
                      key={index}
                      onClick={() => setData(index)}
                      src={i}
                      alt=""
                    />
                  </nav>
                );
              })}
          </div>
        </div>
        <div className="hbd-1-4">
          <h2>
            <span>{Details.price}</span>
            {Details.priceDetails}
          </h2>
          <br />
          {/* <p>Additional pax $1000</p> <br /> */}
          <Button
            onClick={() => {
              window.location.href = "https://be.aiosell.com/book/885198c71e";
            }}
            child={"Book Now"}
          />
          <p>{Details.features}</p>
          {/* <p>
            Luxury houseboats in Alleppey offer an opulent and immersive
            experience on the scenic backwaters, with a focus on comfort,
            elegance, and personalized service. <br /> <br /> Luxury houseboats
            in Alleppey, Kerala, offer a unique and lavish experience, combining
            traditional charm with modern comforts. These floating palaces
            provide an idyllic setting to explore the serene backwaters, with a
            focus on personalized service, exquisite amenities, and breathtaking
            views. Here’s a detailed description of what you can expect from a
            luxury houseboat:
          </p> */}
        </div>
      </div>
      <HBDetailsTwo></HBDetailsTwo>
    </div>
  );
};

export default HBDetailsOne;
