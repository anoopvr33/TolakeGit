import "./style.css";
import HBDetailsOne from "../../components/Containers/HouseBoat-Details/HouseBoat-Details-one";
import HBDetailsTwo from "../../components/Containers/HouseBoat-Details/House-Boat-Details-two";
import Navbar from "../../components/Containers/Navbar";
import Footer from "../../components/Containers/Footer";
import WhatsApp from "../../components/Elements/WhatsApp";

const HBDetailsMain = () => {
  return (
    <div className="hbd-main-page">
      <Navbar
        head={"HouseBoat For BirthDay Functions"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <HBDetailsOne />
      {/* <HBDetailsTwo /> */}
      <Footer /> <WhatsApp />
    </div>
  );
};

export default HBDetailsMain;
