import Footer from "../../components/Containers/Footer";
import Navbar from "../../components/Containers/Navbar";
import ContactOne from "../../components/Containers/ContactUs-one";
import WhatsApp from "../../components/Elements/WhatsApp";

const ContactUs = () => {
  return (
    <>
      <Navbar
        head={
          <>
            Get Support <span> </span>
            <i className="fa-solid fa-handshake-angle"></i>
          </>
        }
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <ContactOne />
      <Footer />
      <WhatsApp />
    </>
  );
};

export default ContactUs;
