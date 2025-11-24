import HotelServiceTwo from "../../../components/Containers/Service-Two";
import Navbar from "../../../components/Containers/Navbar";
import Footer from "../../../components/Containers/Footer";
import WhatsApp from "../../../components/Elements/WhatsApp";
// background-color: rgb(0, 145, 255);

const ServiceTwo = () => {
  return (
    <>
      <Navbar
        head={"Shikkara"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <HotelServiceTwo />
      <Footer /> <WhatsApp />
    </>
  );
};

export default ServiceTwo;
