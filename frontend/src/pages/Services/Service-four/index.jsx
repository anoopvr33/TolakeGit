import HotelServiceFour from "../../../components/Containers/Service-four";
import Navbar from "../../../components/Containers/Navbar";
import Footer from "../../../components/Containers/Footer";
import WhatsApp from "../../../components/Elements/WhatsApp";
// background-color: rgb(0, 145, 255);

const ServiceFour = () => {
  return (
    <>
      <Navbar
        head={"HouseBoat Cruise"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <HotelServiceFour />
      <Footer /> <WhatsApp />
    </>
  );
};

export default ServiceFour;
