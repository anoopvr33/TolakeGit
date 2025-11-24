import "./style.css";
import HouseBoatOne from "../../components/Containers/HouseBoat-one";
import Navbar from "../../components/Containers/Navbar";
import Footer from "../../components/Containers/Footer";
import WhatsApp from "../../components/Elements/WhatsApp";
// background: linear-gradient(45deg, rgb(198, 156, 109), #764b32);

const HouseBoat = () => {
  return (
    <>
      <Navbar
        head={"Explore Our HouseBoats"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <HouseBoatOne />
      <Footer /> <WhatsApp />
    </>
  );
};

export default HouseBoat;
