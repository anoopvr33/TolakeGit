import "./style.css";
import AboutOne from "../../components/Containers/AboutContents/About-one";
import Navbar from "../../components/Containers/Navbar";
import Footer from "../../components/Containers/Footer";
import WhatsApp from "../../components/Elements/WhatsApp";

const AboutUs = () => {
  return (
    <>
      <Navbar
        head={"Discover our Story"}
        bgcolor={`linear-gradient(45deg, rgb(198, 156, 109), #764b32)`}
      />
      <AboutOne />
      <Footer />
      <WhatsApp />
    </>
  );
};

export default AboutUs;
