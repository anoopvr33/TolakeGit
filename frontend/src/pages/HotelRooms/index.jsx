import HotelRoomOne from "../../components/Containers/HotelRoom-one";
import Footer from "../../components/Containers/Footer";
import Navbar from "../../components/Containers/Navbar";

const HotelRooms = () => {
  return (
    <div>
      <Navbar bgcolor={"blue"} />
      <HotelRoomOne />
      <Footer />
    </div>
  );
};

export default HotelRooms;
