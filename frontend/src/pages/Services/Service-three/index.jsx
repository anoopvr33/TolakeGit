import HotelServiceThree from "../../../components/Containers/Service-three";
import Navbar from "../../../components/Containers/Navbar";
import Footer from "../../../components/Containers/Footer";
import WhatsApp from "../../../components/Elements/WhatsApp";
// background-color: rgb(0, 145, 255);

const ServiceThree = () => {
  return (
    <>
      <Navbar
        head={"HouseBoat Canoeing"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <HotelServiceThree />
      <Footer /> <WhatsApp />
    </>
  );
};

export default ServiceThree;
