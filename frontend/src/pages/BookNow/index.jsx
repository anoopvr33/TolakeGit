import "./style.css";
import BookNowOne from "../../components/Containers/BookingDetails/BookNow-one";
import Navbar from "../../components/Containers/Navbar";
import BookNowTwo from "../../components/Containers/BookingDetails/BookNow-two";
import BookNowFour from "../../components/Containers/BookingDetails/BookNow-four";

const BookNow = () => {
  return (
    <>
      <Navbar />
      <BookNowOne />
      <BookNowTwo />
      <BookNowFour />
    </>
  );
};

export default BookNow;
