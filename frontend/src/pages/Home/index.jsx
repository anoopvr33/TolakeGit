import "./style.css";
import HomeOne from "../../components/Containers/Home-Contents/Home-one";
import HomeTwo from "../../components/Containers//Home-Contents/Home-two";
import HomeThree from "../../components/Containers/Home-Contents/Home-three";
import HomeFour from "../../components/Containers/Home-Contents/Home-four";
import Navbar from "../../components/Containers/Navbar";
import Footer from "../../components/Containers/Footer";
import WhatsApp from "../../components/Elements/WhatsApp";

const Home = () => {
  return (
    <>
      <Navbar />
      <HomeOne />
      <HomeTwo />
      <HomeThree />
      <HomeFour />
      <Footer /> <WhatsApp />
    </>
  );
};

export default Home;
