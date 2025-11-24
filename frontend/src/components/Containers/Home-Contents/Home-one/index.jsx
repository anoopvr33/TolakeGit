import "./style.css";
// import Navbar from "../../Navbar";
import Button from "../../../Elements/Button";
import { useNavigate } from "react-router-dom";
import WaterWave from "react-water-wave";
import { useEffect, useState } from "react";

const HomeOne = () => {
  const navigate = useNavigate();
  const [isMobile, setMobile] = useState(false);

  const OnNavButton = (path) => {
    // navigate(path);
    console.log("haai", path);
    window.location.href = path;
    // "https://be.aiosell.com/book/885198c71e"
  };

  const supportsWebGL = (() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) return false;

      // Check floating texture support
      return !!gl.getExtension("OES_texture_float");
    } catch (e) {
      return false;
    }
  })();

  useEffect(() => {
    const handleResize = () => {
      setMobile(window.innerWidth < 700);
    };

    handleResize(); // check immediately
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {}, [isMobile]);

  return (
    <div className="home-1-1">
      {/* <h2>+91 87568596779</h2> */}
      <div className="home-1-1-shade"></div>
      {isMobile || !supportsWebGL ? (
        <div
          style={{
            height: "100vh",
            width: "100%",
            backgroundImage: "url('/freepik__retouch__76293.jpeg')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></div>
      ) : (
        <WaterWave
          imageUrl={"/pexels-mikhail-nilov-6964894.jpg"}
          style={{
            height: "100vh",
            width: "100%",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          {(methods) => <></>}
        </WaterWave>
      )}

      {/* <Navbar /> */}
      <div className="home-1-2">
        <div className="home-1-3">
          <h3>WELCOME TO</h3>
          <h1>TOLAKE</h1>
          <p>
            where we offer an unforgettable Kerala houseboat experience,
            immersing you in the serene beauty of tranquil backwaters and lush
            landscapes.
          </p>
          <h2>Contact No: +91 9895833141</h2>
        </div>
        <div className="home-1-4">
          <Button
            child={"Book Now"}
            onClick={() =>
              OnNavButton("https://be.aiosell.com/book/885198c71e")
            }
          ></Button>
          <Button
            onClick={() => (window.location.href = "tel:+919895833141")}
            child={"Call Now"}
          />
          <Button
            onClick={() => (window.location.href = "mailto:mail@tolake.in")}
            child={"Mail Now"}
          />
          <Button onClick={() => navigate("/house-boat")} child={"For More"} />
        </div>
      </div>
    </div>
  );
};

export default HomeOne;
